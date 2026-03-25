require('dotenv').config();
const mongoose = require('mongoose');

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);

  const CreditCard = require('../src/models/CreditCard');
  const User = require('../src/models/User');

  // ── Busca el primer usuario para asignar createdBy ──────────────────────
  const user = await User.findOne();
  if (!user) {
    console.error('No hay usuarios en la BD. Crea un usuario primero.');
    process.exit(1);
  }
  console.log(`Asignando tarjetas al usuario: ${user.email || user._id}`);

  // Solo borra las tarjetas del usuario actual, no las de todos
  await CreditCard.deleteMany({ createdBy: user._id });

  // ── Fechas fijas relativas al 26/03/2026 ────────────────────────────────
  const d = (dateStr) => new Date(dateStr);

  const cards = [
    // ── ACTIVAS (expiración > 30 días desde hoy) ────────────────────────
    {
      cardId: 'VISA-001', name: 'Visa Platinum',
      description: 'Tarjeta premium con beneficios exclusivos para clientes VIP del banco',
      logoUrl: 'https://1000marcas.net/wp-content/uploads/2019/12/VISA-Logo-2014.png',
      ownerCedula: '1713175071',
      releaseDate: d('2025-03-24'),
      expirationDate: d('2029-03-24'),
      createdBy: user._id,
    },
    {
      cardId: 'MAST-002', name: 'Mastercard Gold',
      description: 'Tarjeta dorada con cashback del 2% en todas las compras realizadas',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png',
      ownerCedula: '1704862058',
      releaseDate: d('2025-05-01'),
      expirationDate: d('2029-05-01'),
      createdBy: user._id,
    },
    {
      cardId: 'AMER-003', name: 'American Express',
      description: 'Tarjeta de viajes con millas acumulables y acceso a salas VIP premium',
      logoUrl: 'https://1000logos.net/wp-content/uploads/2016/10/American-Express-Color.png',
      ownerCedula: '1720456789',
      releaseDate: d('2025-08-15'),
      expirationDate: d('2029-08-15'),
      createdBy: user._id,
    },
    {
      cardId: 'DISC-004', name: 'Discover Elite',
      description: 'Tarjeta de recompensas con beneficios exclusivos en compras en línea',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Discover_Card_logo.svg/960px-Discover_Card_logo.svg.png',
      ownerCedula: '0926687856',
      releaseDate: d('2025-10-01'),
      expirationDate: d('2029-10-01'),
      createdBy: user._id,
    },
    {
      cardId: 'VSAB-005', name: 'Visa Business',
      description: 'Tarjeta empresarial con control de gastos y reportes mensuales detallados',
      logoUrl: 'https://1000marcas.net/wp-content/uploads/2019/12/VISA-Logo-2014.png',
      ownerCedula: '1803456789',
      releaseDate: d('2025-12-01'),
      expirationDate: d('2029-12-01'),
      createdBy: user._id,
    },
    {
      cardId: 'MSIN-006', name: 'Mastercard Infinite',
      description: 'Tarjeta de lujo con seguro de viaje incluido y concierge personalizado',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png',
      ownerCedula: '0301234566',
      releaseDate: d('2026-01-15'),
      expirationDate: d('2030-01-15'),
      createdBy: user._id,
    },

    // ── POR VENCER (expiran en < 30 días desde 24/03/2026) ──────────────
    {
      cardId: 'DINR-007', name: 'Diners Club',
      description: 'Tarjeta exclusiva para ejecutivos con beneficios en restaurantes premium',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Diners_Club_Logo3.svg',
      ownerCedula: '1756789012',
      releaseDate: d('2022-03-13'),
      expirationDate: d('2026-04-13'), // 20 días adelante
      createdBy: user._id,
    },
    {
      cardId: 'VSIG-008', name: 'Visa Signature',
      description: 'Tarjeta premium con acceso a eventos exclusivos y descuentos especiales',
      logoUrl: 'https://1000marcas.net/wp-content/uploads/2019/12/VISA-Logo-2014.png',
      ownerCedula: '0400757101',
      releaseDate: d('2022-03-03'),
      expirationDate: d('2026-04-03'), // 10 días adelante
      createdBy: user._id,
    },
    {
      cardId: 'MWRL-009', name: 'Mastercard World',
      description: 'Tarjeta internacional con cobertura global y asistencia al viajero',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png',
      ownerCedula: '1312345678',
      releaseDate: d('2022-02-27'),
      expirationDate: d('2026-03-29'), // 5 días adelante
      createdBy: user._id,
    },

    // ── EXPIRADAS ────────────────────────────────────────────────────────
    {
      cardId: 'VSAV-010', name: 'Visa Advantage',
      description: 'Tarjeta clásica con beneficios básicos y cupo accesible para clientes',
      logoUrl: 'https://1000marcas.net/wp-content/uploads/2019/12/VISA-Logo-2014.png',
      ownerCedula: '0502343683',
      releaseDate: d('2021-12-01'),
      expirationDate: d('2026-02-13'), // 40 días atrás
      createdBy: user._id,
    },
    {
      cardId: 'MSTD-011', name: 'Mastercard Standard',
      description: 'Tarjeta estándar con beneficios esenciales para uso cotidiano del cliente',
      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png',
      ownerCedula: '1104567890',
      releaseDate: d('2021-08-01'),
      expirationDate: d('2025-11-25'), // 120 días atrás
      createdBy: user._id,
    },
    {
      cardId: 'AMGD-012', name: 'Amex Green',
      description: 'Tarjeta verde con beneficios de sustentabilidad y puntos por compras',
      logoUrl: 'https://1000logos.net/wp-content/uploads/2016/10/American-Express-Color.png',
      ownerCedula: '1756781234',
      releaseDate: d('2021-05-01'),
      expirationDate: d('2025-09-06'), // 200 días atrás
      createdBy: user._id,
    },
  ];

  // insertMany con { ordered: false } para no parar si uno falla
  const result = await CreditCard.collection.insertMany(cards, { ordered: false });
  console.log(`${result.insertedCount} tarjetas creadas para usuario ${user.email || user._id}:`);
  console.log('   → 6 activas');
  console.log('   → 3 por vencer (< 30 días)');
  console.log('   → 3 expiradas');
  process.exit(0);
};

seed().catch(err => {
  console.error('Error en seed:', err.message);
  process.exit(1);
});