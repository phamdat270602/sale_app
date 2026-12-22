const express = require('express');
const router = express.Router();
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

// Public: List all categories (no auth required)
router.get('/', getAllCategories);

// Public: Get category by id (no auth required)
router.get('/:id', getCategoryById);

// Admin only: Create category
router.post('/', authenticateToken, requireAdmin, createCategory);

// Admin only: Update category
router.put('/:id', authenticateToken, requireAdmin, updateCategory);

// Admin only: Delete category
router.delete('/:id', authenticateToken, requireAdmin, deleteCategory);

module.exports = router;