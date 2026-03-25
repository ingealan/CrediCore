import * as z from 'zod';

export const C = {
    bg: '#0b1326', surfaceC: '#171f33', surfaceCH: '#222a3e',
    surfaceLow: '#060d20', surfaceContLow: '#131b2e',
    primary: '#adc6ff', primaryC: '#4d8eff',
    onPrimary: '#002e6a', onSurface: '#dbe2fd', onSurfaceV: '#c2c6d6',
    outlineV: '#424754', error: '#ffb4ab', secondary: '#b9c8de',
    tertiary: '#bdc8d3', surfaceBright: '#31394d',
};

export const inputBase = {
    width: '100%', boxSizing: 'border-box',
    backgroundColor: C.surfaceLow, border: 'none',
    borderRadius: '0.375rem', padding: '0.85rem 1rem',
    fontSize: '0.875rem', color: C.onSurface,
    outline: 'none', fontFamily: 'Inter, sans-serif',
    transition: 'box-shadow 0.15s',
};

export const fs = { boxShadow: `0 0 0 2px ${C.primary}50` };
export const bs = { boxShadow: `0 0 0 1px ${C.outlineV}30` };
export const ef = { boxShadow: `0 0 0 2px ${C.error}40` };
export const eb = { boxShadow: `0 0 0 1px ${C.error}40` };

export const LOGO_SUGGESTIONS = [
    { label: 'Visa', url: 'https://1000marcas.net/wp-content/uploads/2019/12/VISA-Logo-2014.png', keywords: ['visa'] },
    { label: 'Mastercard', url: 'https://upload.wikimedia.org/wikipedia/commons/7/72/MasterCard_early_1990s_logo.png', keywords: ['master', 'mastercard'] },
    { label: 'Amex', url: 'https://1000logos.net/wp-content/uploads/2016/10/American-Express-Color.png', keywords: ['amex', 'american'] },
    { label: 'Diners', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Diners_Club_Logo3.svg', keywords: ['diners'] },
    { label: 'Discover', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Discover_Card_logo.svg/960px-Discover_Card_logo.svg.png', keywords: ['discover'] },
    { label: 'PayPal', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Paypal_2014_logo.png', keywords: ['paypal'] },
    { label: 'Apple', url: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', keywords: ['apple'] },
];

const SECUENCIAS_INVALIDAS = new Set([
    '0000000000', '1111111111', '2222222222', '3333333333', '4444444444',
    '5555555555', '6666666666', '7777777777', '8888888888', '9999999999',
    '1234567890', '0987654321',
]);
const PROVINCIAS_VALIDAS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 30]);

export function validateCedula(cedula) {
    if (!cedula) return false;
    const clean = String(cedula).trim().replace(/[\s\-]/g, '');
    if (!/^\d{10}$/.test(clean)) return false;
    if (SECUENCIAS_INVALIDAS.has(clean)) return false;
    const provincia = parseInt(clean.substring(0, 2), 10);
    if (!PROVINCIAS_VALIDAS.has(provincia)) return false;
    if (parseInt(clean[2], 10) > 5) return false;
    const coef = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let suma = 0;
    for (let i = 0; i < 9; i++) {
        let val = parseInt(clean[i], 10) * coef[i];
        if (val >= 10) val -= 9;
        suma += val;
    }
    return ((10 - (suma % 10)) % 10) === parseInt(clean[9], 10);
}

export function getAutoLogo(name = '') {
    const l = name.toLowerCase();
    const match = LOGO_SUGGESTIONS.find(s => s.keywords.some(k => l.includes(k)));
    return match?.url || '';
}

export const cardSchema = z.object({
    name: z.string()
        .min(5, 'Mínimo 5 caracteres').max(50, 'Máximo 50 caracteres')
        .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo letras'),
    description: z.string()
        .min(10, 'Mínimo 10 caracteres').max(100, 'Máximo 100 caracteres'),
    logoUrl: z.string().url('URL inválida').or(z.literal('')).optional(),
    ownerCedula: z.string()
        .min(10, '10 dígitos').max(10, '10 dígitos')
        .refine(v => !/[^0-9]/.test(v.trim()), 'Solo dígitos')
        .refine(v => { if (v.length !== 10) return true; return !SECUENCIAS_INVALIDAS.has(v); }, 'Secuencia no permitida')
        .refine(validateCedula, 'Cédula ecuatoriana inválida'),
    releaseDate: z.string().min(1, 'Requerida'),
});