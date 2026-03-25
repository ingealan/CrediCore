const groq = require('../config/groq');
const CreditCard = require('../models/CreditCard');
const User = require('../models/User');

// ══════════════════════════════════════════════════════════════════════
//  DEFINICIÓN DE HERRAMIENTAS — el modelo elige cuál(es) invocar
// ══════════════════════════════════════════════════════════════════════
const tools = [
  {
    type: 'function',
    function: {
      name: 'obtener_resumen_general',
      description: 'Estadísticas globales del sistema: totales, vencimientos a 30/60/90 días, últimas tarjetas registradas y conteo de usuarios.',
      parameters: { type: 'object', properties: {}, required: [] },
    },
  },
  {
    type: 'function',
    function: {
      name: 'buscar_tarjetas',
      description: 'Busca tarjetas aplicando uno o varios filtros: nombre parcial, ID exacto, cédula del propietario y/o estado (vigente, por_vencer, vencida).',
      parameters: {
        type: 'object',
        properties: {
          nombre: { type: 'string', description: 'Nombre parcial o completo de la tarjeta' },
          cardId: { type: 'string', description: 'ID exacto o parcial de la tarjeta' },
          cedula: { type: 'string', description: 'Cédula ecuatoriana del propietario' },
          estado: { type: 'string', enum: ['vigente', 'por_vencer', 'vencida'], description: 'Filtro por estado actual' },
          limite: { type: 'number', description: 'Máximo de resultados (default 10, max 50)' },
        },
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'analizar_vencimientos',
      description: 'Análisis de riesgo de vencimientos: tarjetas próximas a vencer en una ventana de días, distribución mensual y tarjetas ya vencidas.',
      parameters: {
        type: 'object',
        properties: {
          dias: { type: 'number', description: 'Ventana en días hacia el futuro a analizar (ej: 30, 60, 90, 180). Default 90.' },
        },
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'tendencias_de_registro',
      description: 'Agrupa tarjetas creadas o emitidas por mes para identificar tendencias de crecimiento o estacionalidad.',
      parameters: {
        type: 'object',
        properties: {
          campo: { type: 'string', enum: ['createdAt', 'releaseDate'], description: 'Campo de fecha a agrupar (registro vs emisión). Default createdAt.' },
          meses: { type: 'number', description: 'Cuántos meses hacia atrás analizar. Default 6.' },
        },
        required: [],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'actividad_por_usuario',
      description: 'Cuántas tarjetas ha registrado cada usuario, su rol, porcentaje del total y su última actividad. Útil para auditoría.',
      parameters: { type: 'object', properties: {}, required: [] },
    },
  },
];

// ══════════════════════════════════════════════════════════════════════
//  EJECUTORES — cada función hace la query real a MongoDB
// ══════════════════════════════════════════════════════════════════════
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const MESES_CORTO = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const ahoraEC = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset() - 300);
  return now;
};

const executors = {

  async obtener_resumen_general() {
    const now = ahoraEC();
    const addDays = d => { const x = new Date(now); x.setDate(x.getDate() + d); return x; };

    const [total, vig30, vig60, vig90, vencidas, usuarios, recientes] = await Promise.all([
      CreditCard.countDocuments(),
      CreditCard.countDocuments({ expirationDate: { $gte: now, $lte: addDays(30) } }),
      CreditCard.countDocuments({ expirationDate: { $gte: now, $lte: addDays(60) } }),
      CreditCard.countDocuments({ expirationDate: { $gte: now, $lte: addDays(90) } }),
      CreditCard.countDocuments({ expirationDate: { $lt: now } }),
      User.countDocuments(),
      CreditCard.find().sort({ createdAt: -1 }).limit(5)
        .select('name cardId ownerCedula releaseDate expirationDate'),
    ]);

    return {
      fecha_consulta: now.toISOString().split('T')[0],
      total_tarjetas: total,
      tarjetas_vigentes: total - vencidas,
      tarjetas_vencidas: vencidas,
      proximas_a_vencer: { en_30_dias: vig30, en_60_dias: vig60, en_90_dias: vig90 },
      total_usuarios: usuarios,
      ultimas_5_registradas: recientes.map(c => ({
        nombre: c.name,
        id: c.cardId,
        cedula: c.ownerCedula,
        emision: c.releaseDate?.toISOString().split('T')[0],
        vencimiento: c.expirationDate?.toISOString().split('T')[0],
        dias_restantes: c.expirationDate
          ? Math.ceil((c.expirationDate - now) / 86400000)
          : null,
      })),
    };
  },

  async buscar_tarjetas({ nombre, cardId, cedula, estado, limite = 10 }) {
    const now = ahoraEC();
    const in30 = new Date(now); in30.setDate(in30.getDate() + 30);

    const q = {};
    if (nombre) q.name = { $regex: nombre, $options: 'i' };
    if (cardId) q.cardId = { $regex: cardId, $options: 'i' };
    if (cedula) q.ownerCedula = cedula;
    if (estado === 'vencida') q.expirationDate = { $lt: now };
    if (estado === 'por_vencer') q.expirationDate = { $gte: now, $lte: in30 };
    if (estado === 'vigente') q.expirationDate = { $gt: in30 };

    const cards = await CreditCard.find(q)
      .sort({ expirationDate: 1 })
      .limit(Math.min(limite, 50))
      .select('name cardId ownerCedula releaseDate expirationDate description');

    const fmt = c => {
      const dias = c.expirationDate
        ? Math.ceil((c.expirationDate - now) / 86400000)
        : null;
      return {
        nombre: c.name,
        id: c.cardId,
        descripcion: c.description,
        cedula: c.ownerCedula,
        emision: c.releaseDate?.toISOString().split('T')[0],
        vencimiento: c.expirationDate?.toISOString().split('T')[0],
        dias_restantes: dias,
        estado: dias === null ? 'sin_fecha'
          : dias < 0 ? 'VENCIDA'
            : dias <= 30 ? 'POR_VENCER_PRONTO'
              : 'VIGENTE',
      };
    };

    return {
      filtros: { nombre, cardId, cedula, estado },
      total_encontradas: cards.length,
      tarjetas: cards.map(fmt),
    };
  },

  async analizar_vencimientos({ dias = 90 }) {
    const now = ahoraEC();
    const hasta = new Date(now); hasta.setDate(hasta.getDate() + dias);

    const [proximas, vencidas, distribucion] = await Promise.all([
      CreditCard.find({ expirationDate: { $gte: now, $lte: hasta } })
        .sort({ expirationDate: 1 })
        .select('name cardId ownerCedula expirationDate'),
      CreditCard.find({ expirationDate: { $lt: now } })
        .sort({ expirationDate: -1 }).limit(15)
        .select('name cardId ownerCedula expirationDate'),
      CreditCard.aggregate([
        { $match: { expirationDate: { $gte: now, $lte: hasta } } },
        {
          $group: {
            _id: { y: { $year: '$expirationDate' }, m: { $month: '$expirationDate' } },
            cantidad: { $sum: 1 },
            ids: { $push: '$cardId' },
          }
        },
        { $sort: { '_id.y': 1, '_id.m': 1 } },
      ]),
    ]);

    return {
      ventana_dias: dias,
      total_proximas: proximas.length,
      total_vencidas: vencidas.length,
      proximas_a_vencer: proximas.map(c => ({
        nombre: c.name, id: c.cardId, cedula: c.ownerCedula,
        vencimiento: c.expirationDate?.toISOString().split('T')[0],
        dias_restantes: Math.ceil((c.expirationDate - now) / 86400000),
      })),
      ya_vencidas: vencidas.map(c => ({
        nombre: c.name, id: c.cardId, cedula: c.ownerCedula,
        vencio: c.expirationDate?.toISOString().split('T')[0],
        dias_vencida: Math.abs(Math.ceil((c.expirationDate - now) / 86400000)),
      })),
      distribucion_mensual: distribucion.map(d => ({
        mes: `${MESES_CORTO[d._id.m - 1]} ${d._id.y}`,
        cantidad: d.cantidad,
        ids: d.ids,
      })),
    };
  },

  async tendencias_de_registro({ campo = 'createdAt', meses = 6 }) {
    const desde = ahoraEC();
    desde.setMonth(desde.getMonth() - meses);

    const data = await CreditCard.aggregate([
      { $match: { [campo]: { $gte: desde } } },
      {
        $group: {
          _id: { y: { $year: `$${campo}` }, m: { $month: `$${campo}` } },
          cantidad: { $sum: 1 },
        }
      },
      { $sort: { '_id.y': 1, '_id.m': 1 } },
    ]);

    const total = data.reduce((s, d) => s + d.cantidad, 0);
    const prom = data.length ? (total / data.length).toFixed(1) : 0;
    const pico = data.length ? data.reduce((mx, d) => d.cantidad > mx.cantidad ? d : mx, data[0]) : null;
    const reciente = data.length ? data[data.length - 1] : null;
    const anterior = data.length > 1 ? data[data.length - 2] : null;
    const tendencia = reciente && anterior
      ? reciente.cantidad > anterior.cantidad ? 'creciente'
        : reciente.cantidad < anterior.cantidad ? 'decreciente'
          : 'estable'
      : 'sin_datos';

    return {
      campo: campo === 'createdAt' ? 'fecha_de_registro' : 'fecha_de_emision',
      periodo_meses: meses,
      total_en_periodo: total,
      promedio_mensual: parseFloat(prom),
      tendencia_reciente: tendencia,
      mes_pico: pico ? { mes: `${MESES[pico._id.m - 1]} ${pico._id.y}`, cantidad: pico.cantidad } : null,
      por_mes: data.map(d => ({
        mes: `${MESES[d._id.m - 1]} ${d._id.y}`,
        cantidad: d.cantidad,
      })),
    };
  },

  async actividad_por_usuario() {
    const data = await CreditCard.aggregate([
      { $lookup: { from: 'users', localField: 'createdBy', foreignField: '_id', as: 'u' } },
      {
        $group: {
          _id: '$createdBy',
          nombre: { $first: { $arrayElemAt: ['$u.name', 0] } },
          email: { $first: { $arrayElemAt: ['$u.email', 0] } },
          rol: { $first: { $arrayElemAt: ['$u.role', 0] } },
          total: { $sum: 1 },
          ultima_actividad: { $max: '$createdAt' },
        }
      },
      { $sort: { total: -1 } },
    ]);

    const grand = data.reduce((s, d) => s + d.total, 0);

    return {
      total_tarjetas_sistema: grand,
      por_usuario: data.map(d => ({
        nombre: d.nombre || '(usuario eliminado)',
        email: d.email || 'N/A',
        rol: d.rol || 'N/A',
        tarjetas: d.total,
        porcentaje: grand ? `${((d.total / grand) * 100).toFixed(1)}%` : '0%',
        ultima_actividad: d.ultima_actividad?.toISOString().split('T')[0],
      })),
    };
  },
};

// ══════════════════════════════════════════════════════════════════════
//  CONTROLLER PRINCIPAL — agentic loop con tool-calling
// ══════════════════════════════════════════════════════════════════════
const chat = async (req, res, next) => {
  try {
    const { message, history = [] } = req.body;
    const hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Guayaquil' });

    const systemPrompt = `Eres ARIA (Asistente de Riesgo e Inteligencia Analítica), especialista integrada en CrediCore, plataforma de gestión de tarjetas de crédito corporativas.

PERSONALIDAD: Analítica, directa, profesional. Responde SIEMPRE en español.

CAPACIDADES (usa las herramientas disponibles para responderlas):
- Resumen general del sistema
- Búsqueda de tarjetas por nombre, ID o cédula
- Análisis de riesgo por vencimiento
- Tendencias y crecimiento histórico
- Auditoría de actividad por usuario

REGLAS ESTRICTAS:
1. NUNCA inventes datos. Usa exclusivamente lo que retornen las herramientas.
2. Si el usuario pide algo fuera de tu alcance, explícalo en una línea.
3. Cuando presentes tarjetas, usa listas claras con los datos más relevantes.
4. Para análisis, destaca hallazgos críticos primero (ej: tarjetas vencidas, riesgo alto).
5. IMPORTANTE: Al usar herramientas, OMITE completamente los parámetros opcionales que no apliquen. No envíes strings vacíos (""). Si no hay filtro de estado, no incluyas el campo "estado" en la llamada
Fecha del sistema hoy: ${hoy}`;

    // Mantener últimos 8 turnos como contexto conversacional
    const conversationHistory = history.slice(-8);

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message },
    ];

    // ── Primera llamada ──
    let resp = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages,
      tools,
      tool_choice: 'auto',
      max_tokens: 1200,
      temperature: 0.15,
    });

    let assistantMsg = resp.choices[0].message;
    const allMessages = [...messages]; // acumulamos para el loop

    // ── Agentic loop: ejecutar tools hasta que el modelo no pida más ──
    let iterations = 0;
    while (assistantMsg.tool_calls?.length && iterations < 5) {
      iterations++;

      // Añadir respuesta del asistente (con tool_calls) al hilo
      allMessages.push(assistantMsg);

      // Ejecutar todas las tools en paralelo
      const toolResults = await Promise.all(
        assistantMsg.tool_calls.map(async (tc) => {
          const args = JSON.parse(tc.function.arguments || '{}');
          const executor = executors[tc.function.name];

          let result;
          if (executor) {
            try { result = await executor(args); }
            catch (e) { result = { error: `Fallo en ${tc.function.name}: ${e.message}` }; }
          } else {
            result = { error: `Herramienta no encontrada: ${tc.function.name}` };
          }

          return {
            role: 'tool',
            tool_call_id: tc.id,
            content: JSON.stringify(result),
          };
        })
      );

      allMessages.push(...toolResults);

      // Nueva llamada con los resultados incorporados
      resp = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: allMessages,
        tools,
        tool_choice: 'auto',
        max_tokens: 1200,
        temperature: 0.15,
      });

      assistantMsg = resp.choices[0].message;
    }

    res.json({ response: assistantMsg.content });
  } catch (err) {
    next(err);
  }
};

module.exports = { chat };