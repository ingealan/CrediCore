require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../src/models/User');

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await User.deleteMany();
  const hash1 = await bcrypt.hash('Admin123!', 10);
  const hash2 = await bcrypt.hash('Agente123!', 10);
  const hash3 = await bcrypt.hash('Cumpl123!', 10);
  await User.insertMany([
    { name: 'Administrador', email: 'admin@credicore.com', password: hash1, role: 'admin' },
    { name: 'Agente Bancario', email: 'agente@credicore.com', password: hash2, role: 'agent' },
    { name: 'Cumplimiento', email: 'cumplimiento@credicore.com', password: hash3, role: 'compliance' }
  ]);
  console.log('Usuarios creadossss');
  process.exit(0);
};

seed().catch(console.error);