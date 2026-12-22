const pool = require('./config/database');
const bcrypt = require('bcryptjs');

async function seedAdmin() {
  try {
    const username = 'admin';
    const email = 'admin@example.com';
    const password = 'admin123';
    const role = 'admin';

    const existing = await pool.query(
      'SELECT id FROM users WHERE username = $1 OR email = $2',
      [username, email]
    );

    if (existing.rows.length > 0) {
      console.log('Admin account already exists.');
      process.exit(0);
    }

    const password_hash = await bcrypt.hash(password, 10);

    await pool.query(
      'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4)',
      [username, email, password_hash, role]
    );

    console.log('Admin account created successfully.');
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
  } catch (err) {
    console.error('Error seeding admin:', err.message);
    process.exit(1);
  } finally {
    pool.end();
  }
}

seedAdmin();