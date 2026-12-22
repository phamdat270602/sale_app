const pool = require('../config/database');

const formatInventoryRecord = (row) => ({
  ...row,
  quantity: Number(row.quantity),
  previous_stock: Number(row.previous_stock),
  new_stock: Number(row.new_stock),
});

const validateInventoryRequest = (body) => {
  const { product_id, quantity, note } = body;

  if (!Number.isInteger(product_id) || product_id <= 0) {
    return 'Product ID must be a positive integer.';
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    return 'Quantity must be a positive integer.';
  }

  if (note !== undefined && typeof note !== 'string') {
    return 'Note must be a string.';
  }

  return null;
};

const changeStock = async (req, res, changeType) => {
  const validationError = validateInventoryRequest(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { product_id, quantity, note } = req.body;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const productResult = await client.query(
      'SELECT id, name, stock_quantity FROM products WHERE id = $1 FOR UPDATE',
      [product_id]
    );

    if (productResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Product not found.' });
    }

    const product = productResult.rows[0];
    const previousStock = Number(product.stock_quantity);

    if (changeType === 'outbound' && quantity > previousStock) {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Insufficient stock for outbound transaction.' });
    }

    const newStock = changeType === 'inbound'
      ? previousStock + quantity
      : previousStock - quantity;

    const updatedProductResult = await client.query(
      `UPDATE products
       SET stock_quantity = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, name, stock_quantity, updated_at`,
      [newStock, product_id]
    );

    const inventoryResult = await client.query(
      `INSERT INTO inventory (product_id, change_type, quantity, previous_stock, new_stock, note)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, product_id, change_type, quantity, previous_stock, new_stock, created_at, note`,
      [product_id, changeType, quantity, previousStock, newStock, note || null]
    );

    await client.query('COMMIT');

    return res.status(201).json({
      message: `Stock ${changeType === 'inbound' ? 'inbound' : 'outbound'} recorded successfully.`,
      product: {
        ...updatedProductResult.rows[0],
        stock_quantity: Number(updatedProductResult.rows[0].stock_quantity),
      },
      inventory: formatInventoryRecord(inventoryResult.rows[0]),
    });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    return res.status(500).json({ message: 'Server error updating inventory.' });
  } finally {
    client.release();
  }
};

const inboundStock = (req, res) => changeStock(req, res, 'inbound');

const outboundStock = (req, res) => changeStock(req, res, 'outbound');

const getInventoryHistory = async (req, res) => {
  try {
    const { product_id } = req.query;
    const params = [];
    let query = `
      SELECT i.id, i.product_id, p.name AS product_name, i.change_type, i.quantity,
             i.previous_stock, i.new_stock, i.created_at, i.note
      FROM inventory i
      INNER JOIN products p ON p.id = i.product_id
    `;

    if (product_id !== undefined) {
      if (!/^\d+$/.test(product_id) || Number(product_id) <= 0) {
        return res.status(400).json({ message: 'Product ID must be a positive integer.' });
      }
      query += ' WHERE i.product_id = $1';
      params.push(Number(product_id));
    }

    query += ' ORDER BY i.created_at DESC, i.id DESC';
    const result = await pool.query(query, params);
    return res.json({ inventory: result.rows.map(formatInventoryRecord) });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error fetching inventory history.' });
  }
};

module.exports = {
  inboundStock,
  outboundStock,
  getInventoryHistory,
};