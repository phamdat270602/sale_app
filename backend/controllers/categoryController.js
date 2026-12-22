const pool = require('../config/database');

const getAllCategories = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, description, created_at FROM categories ORDER BY created_at DESC'
    );
    res.json({ categories: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching categories.' });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT id, name, description, created_at FROM categories WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Category not found.' });
    }

    res.json({ category: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching category.' });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Category name is required.' });
    }

    const existing = await pool.query(
      'SELECT id FROM categories WHERE name = $1',
      [name]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Category name already exists.' });
    }

    const result = await pool.query(
      'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING id, name, description, created_at',
      [name, description || null]
    );

    res.status(201).json({
      message: 'Category created successfully.',
      category: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating category.' });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Category name is required.' });
    }

    const existing = await pool.query(
      'SELECT id FROM categories WHERE name = $1 AND id <> $2',
      [name, id]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Category name already exists.' });
    }

    const result = await pool.query(
      'UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING id, name, description, created_at',
      [name, description || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Category not found.' });
    }

    res.json({
      message: 'Category updated successfully.',
      category: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating category.' });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Category not found.' });
    }

    res.json({ message: 'Category deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting category.' });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};