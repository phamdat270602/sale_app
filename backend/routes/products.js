const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// Public: List all products (no auth required)
router.get('/', getAllProducts);

// Public: Get product by id (no auth required)
router.get('/:id', getProductById);

// Admin only: Create product
router.post('/', authenticateToken, requireAdmin, createProduct);

// Admin only: Update product
router.put('/:id', authenticateToken, requireAdmin, updateProduct);

// Admin only: Delete product
router.delete('/:id', authenticateToken, requireAdmin, deleteProduct);

module.exports = router;