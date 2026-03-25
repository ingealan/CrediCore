const router = require('express').Router();
const { chat } = require('../controllers/ai.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.post('/chat', verifyToken, chat);

module.exports = router;
