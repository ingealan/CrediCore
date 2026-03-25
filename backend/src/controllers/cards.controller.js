const CreditCard = require('../models/CreditCard');
const { generateCardId } = require('../utils/idGenerator');

// Campos permitidos para crear/actualizar una tarjeta (evita Mass Assignment)
const ALLOWED_FIELDS = ['name', 'description', 'logoUrl', 'ownerCedula', 'releaseDate', 'expirationDate'];
const pick = (obj, keys) => keys.reduce((acc, k) => { if (k in obj) acc[k] = obj[k]; return acc; }, {});

const getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, status } = req.query;

    const filter = { createdBy: req.user.id };
    const nameQuery = search || req.query.name; // Soporta 'search' (Cards.jsx) o 'name' legacy
    if (nameQuery && typeof nameQuery === 'string') {
      filter.name = { $regex: nameQuery, $options: 'i' };
    }

    // Filtro por estado de caducidad
    if (status && status !== 'all') {
      const now = new Date();
      const in30Days = new Date(now);
      in30Days.setDate(in30Days.getDate() + 30);

      if (status === 'expired') {
        filter.expirationDate = { $lt: now };
      } else if (status === 'expiring') {
        filter.expirationDate = { $gte: now, $lte: in30Days };
      } else if (status === 'active') {
        filter.$or = [
          { expirationDate: { $gt: in30Days } },
          { expirationDate: null }
        ];
      }
    }

    const total = await CreditCard.countDocuments(filter);
    const cards = await CreditCard.find(filter)
      .skip((page - 1) * limit).limit(Number(limit))
      .sort({ createdAt: -1 });

    res.json({ cards, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
};

const getOne = async (req, res, next) => {
  try {
    const card = await CreditCard.findOne({ cardId: req.params.id });
    if (!card) return res.status(404).json({ message: 'Tarjeta no encontrada' });
    res.json(card);
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    // Solo se aceptan los campos de la whitelist (evita Mass Assignment)
    const payload = pick(req.body, ALLOWED_FIELDS);
    const count = await CreditCard.countDocuments();
    const cardId = generateCardId(payload.name, count + 1);
    const card = await CreditCard.create({ ...payload, cardId, createdBy: req.user.id });
    res.status(201).json(card);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    // Whitelist de campos + IDOR fix: solo el creador puede editar su tarjeta
    const payload = pick(req.body, ALLOWED_FIELDS);
    const card = await CreditCard.findOneAndUpdate(
      { cardId: req.params.id, createdBy: req.user.id },
      payload,
      { new: true, runValidators: true }
    );
    if (!card) return res.status(404).json({ message: 'Tarjeta no encontrada o sin permisos' });
    res.json(card);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    // IDOR fix: solo el creador puede eliminar su tarjeta
    const card = await CreditCard.findOneAndDelete({ cardId: req.params.id, createdBy: req.user.id });
    if (!card) return res.status(404).json({ message: 'Tarjeta no encontrada o sin permisos' });
    res.json({ message: 'Tarjeta eliminada' });
  } catch (err) { next(err); }
};

module.exports = { getAll, getOne, create, update, remove };
