// src/utils/cedula.validator.js

/**
 * Provincias válidas del Ecuador
 * 01-24: provincias continentales e insulares
 * 30:    ecuatorianos en el exterior
 */
const PROVINCIAS_VALIDAS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24,
  30
]);

/**
 * Secuencias trivialmente inválidas (pasan el algoritmo pero no son reales)
 */
const SECUENCIAS_INVALIDAS = new Set([
  '0000000000',
  '1111111111',
  '2222222222',
  '3333333333',
  '4444444444',
  '5555555555',
  '6666666666',
  '7777777777',
  '8888888888',
  '9999999999',
  '1234567890',
  '0987654321',
]);

/**
 * Valida una cédula ecuatoriana de persona natural.
 * 
 * Reglas:
 * - 10 dígitos exactos
 * - Primeros 2 dígitos: código de provincia (01-24 o 30)
 * - Tercer dígito: 0-5 (persona natural); 6+ corresponde a RUC, no cédula
 * - Dígito verificador (pos 10): algoritmo módulo 10
 * 
 * @param {string} cedula
 * @returns {{ valid: boolean, error?: string }}
 */
const validateCedulaDetailed = (cedula) => {
  // 1. Sanitización básica
  if (cedula === null || cedula === undefined) {
    return { valid: false, error: 'Cédula requerida' };
  }

  const clean = String(cedula).trim().replace(/[\s\-]/g, '');

  // 2. Formato: exactamente 10 dígitos
  if (!/^\d{10}$/.test(clean)) {
    return { valid: false, error: 'La cédula debe tener exactamente 10 dígitos numéricos' };
  }

  // 3. Secuencias trivialmente inválidas
  if (SECUENCIAS_INVALIDAS.has(clean)) {
    return { valid: false, error: 'Cédula inválida: secuencia no permitida' };
  }

  // 4. Validar provincia (primeros 2 dígitos)
  const provincia = parseInt(clean.substring(0, 2), 10);
  if (!PROVINCIAS_VALIDAS.has(provincia)) {
    return { valid: false, error: `Código de provincia inválido: ${String(provincia).padStart(2, '0')}` };
  }

  // 5. Tercer dígito: solo 0-5 para personas naturales (cédula de identidad)
  //    6 = entidades públicas (RUC)
  //    8 = sociedades extranjeras  (RUC)
  //    9 = personas jurídicas privadas (RUC)
  const tercerDigito = parseInt(clean[2], 10);
  if (tercerDigito > 5) {
    return {
      valid: false,
      error: `El tercer dígito ${tercerDigito} corresponde a RUC, no a cédula de identidad`
    };
  }

  // 6. Algoritmo módulo 10 (dígito verificador)
  const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let suma = 0;

  for (let i = 0; i < 9; i++) {
    let val = parseInt(clean[i], 10) * coeficientes[i];
    if (val >= 10) val -= 9;
    suma += val;
  }

  const verificadorCalculado = (10 - (suma % 10)) % 10;
  const verificadorCedula = parseInt(clean[9], 10);

  if (verificadorCalculado !== verificadorCedula) {
    return { valid: false, error: 'Dígito verificador inválido' };
  }

  return { valid: true };
};

const validateCedula = (cedula) => validateCedulaDetailed(cedula).valid;

module.exports = { validateCedula, validateCedulaDetailed };