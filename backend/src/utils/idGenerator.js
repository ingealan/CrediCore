const generateCardId = (name, count) => {
  const prefix = name.replace(/[^a-zA-Z]/g, '').substring(0, 4).toUpperCase().padEnd(4, 'X');
  const number = String(count).padStart(3, '0');
  return `${prefix}-${number}`;
};

module.exports = { generateCardId };
