require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

connectDB();
const app = express();

app.set('trust proxy', 1);

app.use(helmet());

// CORS restrictivo: solo permite el origen definido en ALLOWED_ORIGIN (o localhost en dev)
const allowedOrigin = process.env.ALLOWED_ORIGIN || 'http://localhost:3000';
app.use(cors({
    origin: allowedOrigin,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(morgan('dev'));
app.use(express.json());

// Rate limit global: 100 req / 15 min
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100, standardHeaders: true, legacyHeaders: false }));

// Rate limit estricto para el login: 5 intentos / 15 min (previene fuerza bruta)
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: { message: 'Demasiados intentos. Intente de nuevo en 15 minutos.' },
    standardHeaders: true,
    legacyHeaders: false,
});

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/cards', require('./routes/cards.routes'));
app.use('/api/ai', require('./routes/ai.routes'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'CrediCore' }));

// Aplicar login limiter sobre la ruta de login específicamente
app.use('/api/auth/login', loginLimiter);

app.use(errorHandler);
module.exports = app;
