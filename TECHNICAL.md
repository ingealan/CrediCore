# 📄 TECHNICAL.md - Revisión Exhaustiva y Absoluta de CrediCore

Este es el documento maestro *deep-dive* que pormenoriza cada decisión arquitectónica, justificación algorítmica y el espectro íntegro de librerías y rutas que orquestan **CrediCore**. Ningún engranaje ha quedado fuera de este registro.

---

## 🏛️ 1. Arquitectura Base y Patrones Implementados

El proyecto implementa un desacople radical estricto dividiendo responsabilidades mediante el stack MERN. 

### Backend (Arquitectura MVC y en Capas)
Se rige bajo un modelo **MVC Parcial / Capas** (Model-Routes-Controllers) para exponer APIs RESTful:
- **Capa de Enrutamiento (`routes/`):** Recibe las llamadas HTTP, orquesta middlewares protectores y mapea hacia funciones específicas. Delega, no ejecuta lógica.
- **Capa de Controlador (`controllers/`):** El cerebro abstracto del MVC. Recibe los `req`/`res`. Purifica y extrae params, implementa lógica de negocio (por ejemplo, construyendo consultas Regex complejas contra MongoDB), y estructura respuestas uniformes o atrapa excepciones lanzándolas al `next()`.
- **Capa de Datos/Dominios (`models/`):** Modelos *Mongoose*. No son simples DTOs, incluyen "lógica de modelo gordo" como comprobadores de passwords nativos instanciables (`comparePassword`) y hooks pre-save que calculan cronogramas temporales.

### Frontend (Arquitectura Orientada a Componentes y Estado Flux)
- **Component-Based:** Fragmentación atómica. Se han diseñado subcarpetas (`components/ai`, `components/cardsnew`, `components/dashboard`) para separar las vistas gigantes (Pages) en legos independientes, reutilizables y con ciclo de vida encapsulado, aislando *renders* destructivos.
- **Global State (Zustand):** Evita el anti-patrón *Prop-Drilling*. Se instancian repositorios como `cardStore.js` o `authStore.js` que fungen como la única fuente de la verdad para inyectar variables transversalmente a cualquier árbol sin importar su profundidad jerárquica.

---

## 📦 2. Disección Exhaustiva de Dependencias (`package.json`)

El "por qué" detrás de cada bit importado en el proyecto. No existen dependencias redundantes; este es su rol explícito:

### Backend Dependencies
1. **`express`**: El motor web asíncrono sobre Node. Levanta el server e instrumenta el ciclo request-response.
2. **`mongoose`**: ODM (Object Data Modeling) por excelencia de MongoDB. Intermediario estricto que dota a una DB NoSQL de esquemas tipados (Schemas), validadores por omisión y queries promisorias amigables a JS `(async/await)`.
3. **`jsonwebtoken`**: Pilar transaccional stateless. Empaca cryptográficamente los metadatos tras un login (IDs de cliente) impidiendo mutaciones en el trayecto al frontend.
4. **`bcryptjs`**: Motor de asimetría unidireccional. Hashea passwords saltando los bytes 10 veces en ciclo para imposibilitar rainbow tables y crackeos por base de datos comprometida.
5. **`express-rate-limit`**: Escudo contra ataques DDoS y de fuerza bruta (Bruteforce mitigations). Penaliza IPs mediante cuotas (ej. max 5 intents en 15 mins a login).
6. **`helmet`**: Capa impenetrable de 15+ sub-middlewares que sellan vulnerabilidades OWASP vía HTTP Headers (protección a ataques por inyección CSS/XSS y Sniffing MIME).
7. **`cors`**: (Cross-Origin Resource Sharing) Previene que otros dominios o clientes ajenos ejecuten llamadas Ajax contra el propio API.
8. **`groq-sdk`**: El puente comunicacional optimizado y tipado oficial de Groq permitiendo conectarse usando credenciales de IAM hacia Llama 3 70B para latencias de medio segundo.
9. **`dotenv` & `morgan`**: Respectivamente; lectura blindada segura de variables operativas `.env` sin revelar en GH, y logger proactivo para stdout visualmente en el servidor.

### Frontend Dependencies
1. **`react` & `react-dom`**: Renderizado atómico e interactividad subyacente.
2. **`react-router-dom`**: Manipulación de historial de URL del Browser virtual, cambiando pantallas como SPA fluida sin tener que reiniciar ni refrescar la página física.
3. **`zustand`**: El Santo Grial del State Management simplificado; permite variables y setters mutables en memoria, con menos fricción y lag que Redux Reducers.
4. **`react-hook-form` & `@hookform/resolvers`**: Destruye los ineficientes form inputs de react estándar (que causan rererenders a cada tipeo). Mantiene variables de input bajo el capó sin impactar re-pintado hasta el submit.
5. **`zod`**: Validador de esquemas implacable isomorfo (Tipo Typescript pero Run-Time). Impide que `react-hook-form` envíe formularios mutilados o inválidos (IDs de longitudes incorrectas, formatos url rotos).
6. **`axios`**: Cliente HTTP asíncrono inmensamente superior a `fetch()` nativo. Su poder recae en los **Instancias e Interceptors**. Todo JWT viaja por ahí invisible a los ojos de los componentes visuales.
7. **`date-fns`**: Manipulación matemática pura del tiempo en Browser. Detecta sin errores desfases de zonas horarias para imprimir si una entidad (`releaseDate`) caducará visualmente.
8. **`tailwindcss` (+ `forms` / `container-queries`)**: Motor atómico CSS hiper rápido.
9. **`react-hot-toast`**: Subsistema deslindado y bello de notificaciones pop-up funcionales.
10. **`lucide-react`**: Vectorización iconográfica ligera de Google no dependiente de librerías CSS rústicas.

---

## 🚦 3. Flujo Exhaustivo de Endpoints e Interacciones (Archivos de Rutas)

### `auth.routes.js`
- **`POST /api/auth/login`**:
  - *Recibe*: `{ email, password }` crudos.
  - *Lógica*: Comprueba BD (`User.findOne`), ejecuta bcrypt hash match. Si triunfa, inyecta JWT firmado con `JWT_SECRET`.
  - *Retorna*: `200 { token, user: { id... } }` o `401 Unauthorized` si falla.
- **`POST /api/auth/logout`**:
  - *Recibe*: Bearer JWT en Header (Verificado por middleware).
  - *Lógica/Retorna*: Mata lógica sesión (Frontend vacía caché LocalStorage localmente al recibir status 200).
- **`GET /api/auth/me`**:
  - *Recibe*: Bearer JWT en Header. Usa middleware `verifyToken` que extrae `req.user.id`.
  - *Lógica*: Hit a la base Mongoose buscando ID, ocluyendo password (select -pwd).
  - *Retorna*: Perfil vivo del usuario en BD. Sirve para auto-logins tras refresh de f5 en React.

### `cards.routes.js`
- **`GET /api/cards?page=X&limit=Y&name=Z`**:
  - *Recibe*: Bearer JWT. Queries Opcionales para paginerío y filtros Regex insensibles.
  - *Lógica*: Intercepta total, hace skip y limites, y calcula total pages de Mongo.
  - *Retorna*: Objeto complejo `{ cards: [...], total, pages, current }`.
- **`POST /api/cards`**:
  - *Recibe*: `name, description, logoUrl, ownerCedula, releaseDate`.
  - *Lógica*: Construye UUID consecutivo y valida en controller, trigger a Pre-Save Hook (caducidad generada) Mongoose Mongo insert.
  - *Retorna*: Nuevo Objeto instanciado.
- *Inlcuye también*: `PUT/:id`, `DELETE/:id`, `GET/:id`.

### `ai.routes.js`
- **`POST /api/ai/chat`**:
  - *Recibe*: `{ message, context(arreglo_datos_frontend) }` bajo Bearer JWT.
  - *Lógica*: Orquesta una llamada HTTP server-to-server pesada a Groq, incrustando metaprompting sistémico prohibiendo que la IA se salga del rol bancario y obligándola a procesar JSON inyectado vivo.
  - *Retorna*: String de respuesta natural pre-parseado en MD.

---

## 📂 4. Profundización Frontend: Guardias, Lógicas y Nuevos Archivos

La capilaridad profunda del front radica en la carpeta `src/components/` y sus Guards.

### Sistema de Guardias (`guards/`)
- **`AuthGuard.jsx`**: Es un Componente de Orden Superior (HOC). Envuelve el tag router. Literalmente ejecuta un `if(zustand.isAuthenticated === false) return <Navigate to="/login" replace />`. La aplicación ni siquiera ejecuta `fetch()` de data prohibida para no autenticados.
- **`GuestGuard.jsx`**: El lado B. Envuelve a la vista Login. Evita que agentes ya loggeados puedan entrar por URL al login y da un bounce de rebote inteligente al dashboard.

### `components/dashboard/`
- **`AlertsPanel.jsx`**: Tarjeta semántica iteradora que extrae del prop `expiring[]` los elementos urgentes calculados via `date-fns` e imbuye urgencia UI sin saturar el DOM general.
- **`KpiCard.jsx`**: Un widget micro-orquestador numérico. Recibe los tallos matemáticos vivos desde el Dashboard e implementa retrasos (delays iterables CSS params) en redibujado subyacente de animaciones cascada y lógica condicional visual de flexes para mostrar flechas arriba/abajo si es crecimiento `trend >= 0`.

### `components/cardsnew/`
- **`SuccessModal.jsx`**: Modal asíncrono de finalización exitosa. Flotante z-index aislado que secuestra foco (Focus Trap), provee al user botones visuales tras crear un plástico (Ir al inicio o sumar otra tarjeta). Su estado vive localmente, aniquilado al destruirse el componente para liberar memoria.

### `components/cards/`
- **`CardWidget.jsx`**: Componentizador que estandariza la vista "Tarjeta Plástica Visual". Internamente consume helper `getCardStatus()` contrastando hoy vs `expirationDate`. Basado en ese return ('expired', 'active', 'expiring'), decide qué SVG Lucide, tintes rojos, amarillos o grises y qué *badges* superponer usando concatenadores lógicos BEM JS `(className={\`card-widget--\${status}\`})`.
- **`FilterSidebar.jsx` & `MobileFilterBar.jsx`**: Ambas caras reponsivas del motor de búsqueda nativo. Extraen variables de memoria levantada del Root parent, exponiendo botones que disparan mutadores de estado local `setStatusFilter` que a su vez regeneran instantáneamente el árbol inferior sin pedir nuevos `REST fetches` contra API, al usar filtrado in-browser puro Array.prototype.filter().

---

## 🧮 5. Cédula Ecuatoriana Registral (Algoritmo Riguroso Analizado)

En el backend yace el centinela maestro: `cedula.validator.js`.
Su flujo descarta por completo validación ineficiente y aborda matemática de Estado:
1. Reemplazo aséptico de espacios (`/[\s\-]/g`) para sanitisar basuras de un portapapeles.
2. Comprobador de existencia Provincial: Parseo `parseInt(str.substring(0, 2))`. Ecuatoriano continental reside en [01-24], Exterior reside en [30]. Todo distinto de esto es arrojado con falso positivo al cesto.
3. Discriminador Físico: El Ecuador reserva el tercer dígito `(< 6)` para entes mortales. Para el motor CrediCore esto previene suplantación jurídica o institucional.
4. *Secuencia iterativa 9-pasos paralela*: Array Hardcodeado cruzando posiciones multiplas `[2,1,2,1,2,...]`. Al superarse valores brutos encima del límite base (10), estos decaen por submodulación aritmética `-9`. Luego, el valor unificado de toda esta algoritmia decae contra una deducción 10-base modular revelando matemáticamente qué dígito ha sido asestado arbitrariamente por Registro Civil en el índice 9 (décimo guarismo de toda IP natural Ecuatoriana). Tolerancia 0.

---

> El ecosistema de de CrediCore no deja nada al azar. Cada dependencia suma a un bloque atómico de render, cada middleware Node prevé un vector explícito de ataque (OWASP), y toda la infraestructura delegacional (DB remota, Vercel front estático, Render Server Engine pesado, Groq external LPU processing) la catapulta como un sistema *enterprise grade* a toda regla.
