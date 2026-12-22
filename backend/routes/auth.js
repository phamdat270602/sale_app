const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { register, login, me } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully.' });
});
router.get('/me', authenticateToken, me);

module.exports = router;