# 💳 CrediCore

> **Plataforma bancaria Full-Stack para gestión de emisión de tarjetas de crédito** — con autenticación JWT, validación de cédula ecuatoriana, asistente IA integrado y arquitectura escalable con NoSQL.

<div align="center">

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Groq](https://img.shields.io/badge/Groq-Llama_3.3_70B-F55036?style=for-the-badge&logo=groq&logoColor=white)](https://groq.com)

[✨ Features](#-features) • [🛠️ Tech Stack](#️-tech-stack) • [🚀 Quick Start](#-quick-start) • [📡 API Docs](#-api-endpoints) • [📐 Architecture](#-arquitectura)

</div>

---

## 🎯 El Problema

Los procesos bancarios de emisión de tarjetas presentan cuellos de botella críticos:

- ❌ **Validaciones manuales** — revisión de cédulas y documentos sin automatización
- ❌ **Sistemas rígidos** — no permiten búsquedas ágiles en grandes volúmenes de datos
- ❌ **Sin visibilidad** — no hay dashboards de vencimientos o alertas en tiempo real
- ❌ **Flujos desconectados** — registro, emisión y auditoría en sistemas separados

## 💡 La Solución

**CrediCore** digitaliza y automatiza el flujo completo de emisión de tarjetas de crédito:

- ✅ **Validación automática de cédula** — algoritmo real del Registro Civil ecuatoriano
- ✅ **ID auto-generado** — patrón `ABCD-001` consistente y trazable
- ✅ **Fechas automáticas** — caducidad calculada exactamente 4 años desde liberación
- ✅ **Asistente IA** — chat bancario con Groq + Llama 3.3 70B integrado al sistema
- ✅ **Dashboard en tiempo real** — métricas, alertas de vencimiento y búsqueda reactiva
- ✅ **Seguridad JWT** — rutas protegidas, guards y borrado efectivo de sesión

---

## ✨ Features

### 🔐 Autenticación y Seguridad
Login institucional con JWT. Rutas protegidas por guards en el frontend. Token verificado en cada request al backend. Logout con borrado efectivo del storage.

### 💳 Gestión de Tarjetas
CRUD completo con validaciones en tiempo real. Formulario dinámico con preview visual de la tarjeta. Auto-detección de logo según el nombre (Visa, Mastercard, Amex, etc.).

```
Nombre: "Visa Platinum"
→ Logo detectado: https://1000marcas.net/wp-content/uploads/2019/12/VISA-Logo-2014.png  ✓
→ ID generado:    VISA-001                     ✓
→ Caducidad:      releaseDate + 4 años exactos ✓
→ Cédula:         Algoritmo Registro Civil EC  ✓
```

### 📊 Dashboard Inteligente
Métricas en tiempo real sobre tarjetas registradas, vencimientos próximos y búsqueda reactiva. Grid de tarjetas con filtros por estado (Activas / Por Vencer / Expiradas).

### 🤖 Asistente IA Bancario
Chat flotante powered by Groq con contexto real del sistema. Conoce las tarjetas registradas y responde preguntas institucionales.

```
Usuario: "¿Cuántas tarjetas vencen este mes?"
IA:      "Tienes 2 tarjetas por vencer en los próximos 30 días:
          - Mastercard Gold (vence 15 Mar 2026)
          - Diners Club (vence 28 Mar 2026)"
```

---

## 🛠️ Tech Stack

<table>
<tr>
<td valign="top" width="33%">

### 🖥️ Frontend
- **React** 19 + **Vite** 6
- **React Router DOM** v7
- **React Hook Form** + **@hookform/resolvers** + **Zod**
- **Zustand** (state management global estricto)
- **date-fns** (manejo avanzado de fechado y expiraciones)
- **Lucide React** (iconografía tipográfica)
- **React Hot Toast** (toasters asíncronos limpios)
- **Tailwind CSS** v4 + **@tailwindcss/container-queries** + **@tailwindcss/forms**
- **Axios** (peticiones robustas e interceptores JWT)

</td>
<td valign="top" width="33%">

### ⚙️ Backend
- **Node.js** 20 + **Express** 4
- **Mongoose** (ODM MongoDB)
- **JSON Web Token** (auth)
- **Bcryptjs** (hash passwords)
- **Groq SDK** (IA)
- **Helmet** + **CORS**
- **Express Rate Limit**
- **Morgan** (logging)

</td>
<td valign="top" width="33%">

### ☁️ Base de Datos & IA
- **MongoDB Atlas** (NoSQL)
- **Groq API** — llama-3.3-70b
- **Vercel** (frontend deploy)
- **Render** (backend deploy)

</td>
</tr>
</table>

### 🤔 ¿Por qué estas tecnologías?

| Elección | Razón |
|----------|-------|
| **MongoDB** | Esquemas flexibles + baja latencia para miles de registros bancarios |
| **JWT stateless** | Escalable horizontalmente, sin estado en el servidor |
| **Groq + Llama 3.3 70B** | Inferencia ultrarrápida (~500ms), tier gratuito generoso |
| **Zustand** | State management sin boilerplate, ideal para estado de sesión y UI |
| **React Hook Form + Zod** | Validación declarativa con feedback en tiempo real |
| **Vite** | HMR instantáneo, builds optimizados para producción |

---

## 🚀 Quick Start

### Prerequisitos

```bash
node -v   # >= 20.x
npm -v    # >= 10.x
```

Cuentas necesarias:
- [MongoDB Atlas](https://www.mongodb.com/atlas) — cluster M0 gratuito
- [Groq Console](https://console.groq.com) — API key gratuita

### 1. Clonar

```bash
git clone https://github.com/tu-usuario/credicore.git
cd credicore
```

### 2. Backend

```bash
cd backend
npm install

cp .env.example .env
# Editar .env con tus credenciales

# Cargar datos iniciales
node seeders/users.seeder.js
node seeders/cards.seeder.js

# Iniciar servidor
npm run dev
# → http://localhost:3001
```

Verificar: `GET http://localhost:3001/api/health` → `{ "status": "ok", "app": "CrediCore" }`

### 3. Frontend

```bash
cd ../frontend
npm install

cp .env.example .env
# VITE_API_URL=http://localhost:3001/api

npm run dev
# → http://localhost:5173
```

---

## 🔑 Variables de Entorno

### Backend — `backend/.env`

```env
PORT=3001
NODE_ENV=development

# MongoDB Atlas
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/credicore

# JWT
JWT_SECRET=tu_secreto_minimo_32_caracteres_aqui
JWT_EXPIRES_IN=8h

# Groq IA
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxx

# CORS
FRONTEND_URL=http://localhost:5173
```

### Frontend — `frontend/.env`

```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=CrediCore
```

### Obtener las keys

| Servicio | Dónde | Tier gratuito |
|----------|-------|---------------|
| MongoDB Atlas | [mongodb.com/atlas](https://mongodb.com/atlas) | ✅ 512MB |
| Groq API | [console.groq.com](https://console.groq.com) | ✅ Generoso |

---

## 👤 Credenciales de Prueba

Generadas por los seeders:

| Email | Password | Rol |
|-------|----------|-----|
| admin@credicore.com | Admin123! | Administrador |
| agente@credicore.com | Agente123! | Agente Bancario |
| cumplimiento@credicore.com | Cumpl123! | Cumplimiento |

---

## 📡 API Endpoints

### Autenticación

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | ❌ | Login con email y password |
| POST | `/api/auth/logout` | ✅ | Cerrar sesión |
| GET | `/api/auth/me` | ✅ | Usuario actual |

```json
// POST /api/auth/login
{ "email": "admin@credicore.com", "password": "Admin123!" }

// Response 200
{ "token": "eyJ...", "user": { "id": "...", "name": "Administrador", "role": "admin" } }
```

### Tarjetas de Crédito

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| GET | `/api/cards` | ✅ | Listar con paginación y búsqueda |
| GET | `/api/cards?page=1&limit=10&name=visa` | ✅ | Filtrar por nombre |
| GET | `/api/cards/:id` | ✅ | Obtener por cardId |
| POST | `/api/cards` | ✅ | Crear tarjeta |
| PUT | `/api/cards/:id` | ✅ | Actualizar tarjeta |
| DELETE | `/api/cards/:id` | ✅ | Eliminar tarjeta |

```json
// POST /api/cards
{
  "name": "Visa Platinum",
  "description": "Tarjeta premium con beneficios exclusivos para clientes VIP",
  "logoUrl": "https://1000marcas.net/wp-content/uploads/2019/12/VISA-Logo-2014.png",
  "ownerCedula": "1713175071",
  "releaseDate": "2026-03-24"
}
// cardId y expirationDate se generan automáticamente en el servidor
```

### Asistente IA

| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| POST | `/api/ai/chat` | ✅ | Chat con asistente bancario |

```json
// POST /api/ai/chat
{ "message": "¿Cuántas tarjetas vencen pronto?", "context": [...cards] }

// Response
{ "response": "Tienes 3 tarjetas por vencer en los próximos 30 días..." }
```

---

## 📐 Arquitectura

El proyecto emplea un paradigma mixto para garantizar separación de responsabilidades:
- **Backend (MVC Modificado):** Sigue un enfoque iterativo del modelo Vista-Controlador, donde las "Vistas" se delegan enteramente al Frontend de React, operando internamente bajo una **Arquitectura en Capas**: Rutas (Routing Layer) → Controladores (Logic Layer) → Modelos (Data Layer).
- **Frontend (Component-Based SPA):** React opera bajo una arquitectura atómica orientada a componentes, apoyada por **Zustand** que imita un flujo unidireccional estricto (estilo Flux) sin el excesivo boilerplate de Redux.

```
┌─────────────────────────────────────────────────────────┐
│              CLIENTE — React + Vite (5173)              │
│                                                         │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │  Dashboard  │  │    Cards     │  │   CardNew /   │  │
│  │  + Métricas │  │  Grid+Filtro │  │   CardEdit    │  │
│  └─────────────┘  └──────────────┘  └───────────────┘  │
│            ↑ Chat IA flotante (Groq)                    │
│            ↑ Guards: AuthGuard / GuestGuard             │
│            ↑ Zustand: authStore + uiStore               │
└─────────────────────┬───────────────────────────────────┘
                      │ HTTP + Authorization: Bearer <JWT>
┌─────────────────────▼───────────────────────────────────┐
│              BACKEND — Node.js + Express (3001)         │
│                                                         │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ /api/auth   │  │  /api/cards  │  │   /api/ai     │  │
│  │  login      │  │  CRUD + pag  │  │   chat proxy  │  │
│  │  logout     │  │  búsqueda    │  │               │  │
│  │  /me        │  │  filtros     │  │               │  │
│  └─────────────┘  └──────────────┘  └───────┬───────┘  │
│                                             │           │
│  Middlewares: verifyToken · helmet · cors · rateLimit   │
└──────────────┬──────────────────────────────┼───────────┘
               │                              │
┌──────────────▼──────────┐    ┌─────────────▼────────────┐
│      MONGODB ATLAS      │    │        GROQ API           │
│                         │    │  llama-3.3-70b-versatile  │
│  collections:           │    │  ~500ms respuesta         │
│  ├── users              │    │  contexto: tarjetas reales│
│  └── credit_cards       │    └──────────────────────────┘
└─────────────────────────┘
```

### Flujo de Autenticación

```
POST /api/auth/login { email, password }
  → bcrypt.compare(password, hash)
  → jwt.sign({ id, email, role }, JWT_SECRET, { expiresIn: '8h' })
  → { token, user }
  → Frontend: localStorage.set('credicore_token', token)
  → Cada request: headers.Authorization = 'Bearer <token>'
  → verifyToken middleware: jwt.verify() → req.user
  → Logout: localStorage.clear() + POST /api/auth/logout
```

### Generación de ID de Tarjeta

```
nombre = "Visa Platinum"
→ prefijo = "VISA" (4 primeras letras uppercase)
→ count   = total de tarjetas existentes + 1
→ numero  = String(count).padStart(3, '0') → "001"
→ cardId  = "VISA-001"
```

### Validación de Cédula Ecuatoriana

```
cédula = "1713175071"

1. Longitud exacta: 10 dígitos          ✓
2. Provincia (01-24 o 30):  17 → Pichincha ✓
3. Tercer dígito < 6:       1 < 6        ✓
4. Coeficientes [2,1,2,1,2,1,2,1,2]:
   1×2=2  7×1=7  1×2=2  3×1=3  1×2=2  7×1=7  5×2=10→1  0×1=0  7×2=14→5
5. Suma: 2+7+2+3+2+7+1+0+5 = 29
6. Verificador: (10 - (29 % 10)) % 10 = 1
7. dígito[9] = 1  →  VÁLIDA ✓
```

---

## ☁️ Infraestructura y Despliegue

La infraestructura de CrediCore está diseñada sobre un esquema híbrido que separa estratégicamente responsabilidades, permitiendo alta disponibilidad y concurrencia elástica.

### Escalabilidad del Stack
- **Edge Layer (Frontend):** Vercel o Netlify se encarga de alojar la SPA estática generada por Vite. Sirve los *assets* comprimidos globalmente a través de su CDN asíncrona reduciendo drásticamente la latencia de primer pintado a cualquier rincón del mundo.
- **Application Layer (Backend):** Usualmente albergada en Railway o Render usando contenedores orquestados sobre un entorno Linux con Alpine. Permite auto-escalado horizontal; puedes desplegar `N` réplicas en clúster al carecer de estado (stateless Auth), balanceando sin problemas peticiones JSON de miles de usuarios.
- **Data Layer (MongoDB):** Alojado en el modelo *Database as a Service* (DBaaS) vía MongoDB Atlas. Garantiza un clúster *Shared-Nothing* redundado por réplicas asíncronas de lectura e índices de persistencia de vida BSON, blindando ante fallos de hardware subyacente.
- **External Dependencies:** API de Groq para procesamiento cognitivo LLM de latencia ultra-baja delegando toda la carga inmensa de los modelos de 70 Billones de parámetros sin comprometer los ciclos de CPU o Threads del servidor local Node.js.

---

## 📂 Estructura del Proyecto

```text
credicore/
│
├── backend/
│   ├── server.js                 # Entry point, inicialización de http
│   ├── .env.example
│   ├── seeders/
│   │   ├── users.seeder.js       # Script poblador de credenciales
│   │   └── cards.seeder.js       # Script poblador de plásticos simulados
│   └── src/
│       ├── app.js                # Core Express: Middlewares, CORS, Helmet, Rate Limits y Routing global
│       ├── config/
│       │   ├── db.js             # Conexión Mongoose a Atlas
│       │   └── groq.js           # Instancia y SDK del LLM
│       ├── models/
│       │   ├── User.js           # Esquema Usuario y métodos (bcrypt compare)
│       │   └── CreditCard.js     # Esquema Tarjeta y pre-save hook cronológico
│       ├── routes/
│       │   ├── auth.routes.js    # Enrutador express POST login/logout
│       │   ├── cards.routes.js   # Enrutador CRUD tarjetas
│       │   └── ai.routes.js      # Enrutador endpoint POST chat
│       ├── controllers/
│       │   ├── ai.controller.js  # Lógica de inyección de BBDD hacia LLM
│       │   ├── auth.controller.js# Lógica JWT sign y auth
│       │   └── cards.controller.js # Lógica transaccional de tarjetas (búsqueda regex)
│       ├── middlewares/
│       │   ├── auth.middleware.js# Barrera protectora decodificadora JWT
│       │   └── errorHandler.js   # Abstracción final global de excepciones node
│       └── utils/
│           ├── cedula.validator.js # Algoritmo Módulo 10 Registro Civil
│           └── idGenerator.js    # Lógica tracking
│
└── frontend/
    └── src/
        ├── App.jsx               # Árbol de enrutamiento principal (React Router)
        ├── main.jsx              # Anclaje de React DOM y variables de entorno VITE
        ├── index.css             # Tailwind base y variables CSS puras
        ├── pages/
        │   ├── AiAssistant.jsx   # Pantalla inmersiva IA
        │   ├── CardNew.jsx       # Vista Formulario react-hook-form de creación
        │   ├── Cards.jsx         # Vista Directorio
        │   ├── Dashboard.jsx     # Vista Panel Control general
        │   ├── Login.jsx         # Vista de autenticación
        │   └── NotFound.jsx      # Fallback 404
        ├── components/
        │   ├── ai/               # Subsistema Asistente 
        │   │   ├── AIAvatar.jsx, AssistantText.jsx, ChatInput.jsx, ChatMessages.jsx, QuickActions.jsx
        │   ├── cards/            # Subsistema Listado y Widgets
        │   │   ├── ActionBtn.jsx, AddCardSlot.jsx, CardWidget.jsx, EmptyState.jsx
        │   │   ├── FilterSidebar.jsx, MobileFilterBar.jsx, PagBtn.jsx, StatusBadge.jsx
        │   ├── cardsnew/         # Subsistema Formularios (CardNew/Edit)
        │   │   ├── CardPreview.jsx, Field.jsx, LogoPicker.jsx, MiniCardPreview.jsx
        │   │   ├── SubmitBtn.jsx, SuccessModal.jsx, constants.js
        │   ├── dashboard/        # Subsistema Resumen de KPI
        │   │   ├── ActivityFeed.jsx, AlertsPanel.jsx, ExpirationChart.jsx, KpiCard.jsx
        │   └── layout/           # Subsistema Estructural
        │       ├── Layout.jsx, Sidebar.jsx
        ├── guards/
        │   ├── AuthGuard.jsx     # HOC prohíbe vista sin token (Redirects to Login)
        │   └── GuestGuard.jsx    # HOC prohíbe vista Login si hay token (Redirects to Dash)
        ├── hooks/
        │   └── useIsMobile.js    # Custom hook de responsividad
        ├── services/
        │   ├── api.js            # Axios instancial + Interceptors header builder
        │   ├── aiService.js, authService.js, cardService.js # Métodos de pegada HTTP puras
        └── store/
            ├── authStore.js      # Zustand Session persistente en LocalStorage
            ├── cardStore.js      # Zustand Caché y Estado de tarjetas en memoria frontal
            └── uiStore.js        # Zustand Controladores visuales del Navbar/Sidebar
```

---

## 🔥 Highlights Técnicos

### 1. Algoritmo de Cédula — Registro Civil Ecuador
```javascript
const validateCedula = (cedula) => {
  if (!/^\d{10}$/.test(cedula)) return false;
  const provincia = parseInt(cedula.substring(0, 2));
  if (provincia < 1 || (provincia > 24 && provincia !== 30)) return false;
  if (parseInt(cedula[2]) >= 6) return false;
  const coef = [2,1,2,1,2,1,2,1,2];
  let suma = 0;
  for (let i = 0; i < 9; i++) {
    let val = parseInt(cedula[i]) * coef[i];
    if (val >= 10) val -= 9;
    suma += val;
  }
  return ((10 - (suma % 10)) % 10) === parseInt(cedula[9]);
};
```

### 2. Pre-save Hook sin bug de next()
```javascript
// Patrón correcto para Mongoose pre-save async
creditCardSchema.pre('save', async function(next) {
  try {
    if (this.releaseDate) {
      const exp = new Date(this.releaseDate);
      exp.setFullYear(exp.getFullYear() + 4);
      this.expirationDate = exp;
    }
    return next();
  } catch (err) {
    return next(err);
  }
});
```

### 3. Estado Global del Sidebar sin prop drilling
```javascript
// uiStore.js — Zustand
export const useUIStore = create((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}));

// Cualquier página sincroniza el marginLeft sin pasar props
const { sidebarCollapsed } = useUIStore();
<main style={{ marginLeft: sidebarCollapsed ? '4.5rem' : '16rem' }}>
```

### 4. Auto-detección de Logo por Nombre
```javascript
// El campo logoUrl se autocompleta al escribir el nombre
useEffect(() => {
  const detected = getAutoLogo(name); // "visa" → clearbit URL
  if (detected && !logoUrl) {
    setValue('logoUrl', detected);  // setValue de react-hook-form
    setLogoAutoDetected(true);
  }
}, [name]);
```

---

## 🌱 Seeders

```bash
cd backend

# Usuarios (3 roles)
node seeders/users.seeder.js

# Tarjetas (15 registros: activas, por vencer y expiradas)
node seeders/cards.seeder.js
```

Los seeders incluyen tarjetas con distintos estados para demo completa:
- **Activas** — fechas futuras normales
- **Por vencer** — expiran en menos de 30 días
- **Expiradas** — fechas pasadas para probar filtros

---

## 📊 Rúbrica de Evaluación

| Criterio | Nivel 1 (10 pts) | Estado |
|----------|-----------------|--------|
| Arquitectura y Lenguajes | React + Vite, Node.js + Express, servicios separados, guards | ✅ |
| Seguridad y JWT | Login funcional, rutas protegidas, logout con clear storage | ✅ |
| Formulario y Validaciones | Colores en tiempo real, cédula real, ID auto, fechas auto | ✅ |
| Módulo de Listado | Grid + búsqueda reactiva, paginación, contador, editar/eliminar | ✅ |
| Base de Datos NoSQL | MongoDB Atlas, esquemas Mongoose, CRUD completo | ✅ |

---

## 🚧 Roadmap

### ✅ v1.0 (Actual — Examen)
- [x] Autenticación JWT con guards
- [x] CRUD completo de tarjetas
- [x] Validación cédula ecuatoriana
- [x] Dashboard con métricas reales
- [x] Asistente IA con Groq
- [x] Sidebar colapsable con Zustand

### 💡 v2.0 (Post-examen)
- [ ] Módulo de gestión de usuarios y roles
- [ ] Exportación de reportes a PDF
- [ ] Notificaciones de vencimiento por email
- [ ] Autenticación OAuth con Google

---

## 📄 Licencia

Proyecto académico — Examen Complexivo · Carrera de Desarrollo de Software  
**Instituto Superior Tecnológico Quito (ITQ)** · Marzo 2026

---

<div align="center">

**Built with ❤️ using React + Node.js + MongoDB + Groq**

</div>