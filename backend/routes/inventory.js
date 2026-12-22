const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const {
  inboundStock,
  outboundStock,
  getInventoryHistory,
} = require('../controllers/inventoryController');

router.use(authenticateToken, requireAdmin);

router.get('/', getInventoryHistory);
router.post('/inbound', inboundStock);
router.post('/outbound', outboundStock);

module.exports = router;