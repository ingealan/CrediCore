const mongoose = require('mongoose');
const { validateCedula } = require('../utils/cedula.validator');

const creditCardSchema = new mongoose.Schema({
  cardId: { type: String, required: true, unique: true },
  name: { type: String, required: true, minlength: 5, maxlength: 50 },
  description: { type: String, required: true, minlength: 10, maxlength: 100 },
  logoUrl: { type: String, default: '' },
  ownerCedula: {
    type: String,
    required: true,
    validate: {
      validator: (v) => validateCedula(v),
      message: 'Cédula ecuatoriana inválida',
    },
  },
  releaseDate: { type: Date, required: true },
  expirationDate: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

creditCardSchema.pre('save', async function () {
  if (this.releaseDate) {
    const exp = new Date(this.releaseDate);
    exp.setFullYear(exp.getFullYear() + 4);
    this.expirationDate = exp;
  }
});

module.exports = mongoose.model('CreditCard', creditCardSchema);