const pool = require('../config/database');

const formatProduct = (row) => ({
  ...row,
  price: row.price !== null ? Number(row.price) : row.price,
  stock_quantity: row.stock_quantity !== null ? Number(row.stock_quantity) : row.stock_quantity,
});

const getAllProducts = async (req, res) => {
  try {
    const { category_id } = req.query;

    let query = `
      SELECT p.id, p.category_id, c.name AS category_name, p.name, p.description,
             p.price, p.image_url, p.stock_quantity, p.created_at, p.updated_at
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `;
    const params = [];

    if (category_id) {
      query += ' WHERE p.category_id = $1';
      params.push(category_id);
    }

    query += ' ORDER BY p.created_at DESC';

    const result = await pool.query(query, params);
    res.json({ products: result.rows.map(formatProduct) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching products.' });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT p.id, p.category_id, c.name AS category_name, p.name, p.description,
              p.price, p.image_url, p.stock_quantity, p.created_at, p.updated_at
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    res.json({ product: formatProduct(result.rows[0]) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching product.' });
  }
};

const createProduct = async (req, res) => {
  try {
    const { category_id, name, description, price, image_url, stock_quantity } = req.body;

    if (!category_id || !name) {
      return res.status(400).json({ message: 'Category ID and product name are required.' });
    }

    // Verify category exists
    const categoryCheck = await pool.query(
      'SELECT id FROM categories WHERE id = $1',
      [category_id]
    );
    if (categoryCheck.rows.length === 0) {
      return res.status(400).json({ message: 'Category does not exist.' });
    }

    const result = await pool.query(
      `INSERT INTO products (category_id, name, description, price, image_url, stock_quantity)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, category_id, name, description, price, image_url, stock_quantity, created_at, updated_at`,
      [category_id, name, description || null, price || 0, image_url || null, stock_quantity || 0]
    );

    res.status(201).json({
      message: 'Product created successfully.',
      product: formatProduct(result.rows[0]),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating product.' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { category_id, name, description, price, image_url, stock_quantity } = req.body;

    // Check if product exists
    const existing = await pool.query('SELECT id FROM products WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    // Verify category exists if provided
    if (category_id) {
      const categoryCheck = await pool.query(
        'SELECT id FROM categories WHERE id = $1',
        [category_id]
      );
      if (categoryCheck.rows.length === 0) {
        return res.status(400).json({ message: 'Category does not exist.' });
      }
    }

    const result = await pool.query(
      `UPDATE products
       SET category_id = COALESCE($1, category_id),
           name = COALESCE($2, name),
           description = COALESCE($3, description),
           price = COALESCE($4, price),
           image_url = COALESCE($5, image_url),
           stock_quantity = COALESCE($6, stock_quantity),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING id, category_id, name, description, price, image_url, stock_quantity, created_at, updated_at`,
      [category_id, name, description, price, image_url, stock_quantity, id]
    );

    res.json({
      message: 'Product updated successfully.',
      product: formatProduct(result.rows[0]),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating product.' });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING id', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    res.json({ message: 'Product deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting product.' });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};