/**
 * Phase 3: Authentication & Authorization - Test Cases
 * Tương thích với STEP.md section 6.1 (bảng kiểm thử theo phase)
 * 
 * Test cases:
 * 1. Đăng nhập Admin
 * 2. Đăng nhập Customer
 * 3. Phân quyền Admin - truy cập API quản trị bằng token Admin
 * 4. Phân quyền Customer - truy cập API quản trị bằng token Customer (403)
 * 5. Bảo mật: truy cập API Admin không có token (401)
 * 6. Bảo mật: mật khẩu đã được băm trong database
 */

const http = require('http');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const BASE_URL = 'http://localhost:3000';
const TEST_DB_URL = 'postgres://postgres:27062002@localhost:5432/sale_app';

let passed = 0;
let failed = 0;
let adminToken = null;
let customerToken = null;
let adminUserId = null;
let customerUserId = null;

function test(name, fn) {
  return fn().then(
    () => { passed++; console.log(`  ✅ PASS: ${name}`); },
    (err) => { failed++; console.log(`  ❌ FAIL: ${name} - ${err.message}`); }
  );
}

function request(method, path, body, token) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runTests() {
  console.log('========================================');
  console.log('PHASE 3: Authentication & Authorization');
  console.log('========================================\n');

  // Test 1: Đăng nhập Admin
  await test('Đăng nhập Admin', async () => {
    const res = await request('POST', '/api/auth/login', {
      username: 'admin',
      password: 'admin123',
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!res.body.token) throw new Error('No token in response');
    if (res.body.user.role !== 'admin') throw new Error(`Expected role admin, got ${res.body.user.role}`);
    if (res.body.user.username !== 'admin') throw new Error(`Expected username admin, got ${res.body.user.username}`);
    adminToken = res.body.token;
    adminUserId = res.body.user.id;
  });

  // Test 2: Đăng nhập Customer
  await test('Đăng nhập Customer', async () => {
    await request('POST', '/api/auth/register', {
      username: 'customer_test',
      email: 'customer@example.com',
      password: 'customer123',
    }).catch(() => {});

    const res = await request('POST', '/api/auth/login', {
      username: 'customer_test',
      password: 'customer123',
    });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!res.body.token) throw new Error('No token in response');
    if (res.body.user.role !== 'customer') throw new Error(`Expected role customer, got ${res.body.user.role}`);
    customerToken = res.body.token;
    customerUserId = res.body.user.id;
  });

  // Test 3: Phân quyền Admin - truy cập API quản trị bằng token Admin
  await test('Phân quyền Admin - truy cập API quản trị bằng token Admin', async () => {
    const res = await request('GET', '/api/users', null, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!Array.isArray(res.body.users)) throw new Error('Response should contain users array');
  });

  // Test 4: Phân quyền Customer - truy cập API quản trị bằng token Customer (403)
  await test('Phân quyền Customer - truy cập API quản trị bằng token Customer (403 Forbidden)', async () => {
    const res = await request('GET', '/api/users', null, customerToken);
    if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
  });

  // Test 5: Bảo mật - truy cập API Admin không có token (401)
  await test('Bảo mật - truy cập API Admin không có token (401 Unauthorized)', async () => {
    const res = await request('GET', '/api/users');
    if (res.status !== 401) throw new Error(`Expected 401, got ${res.status}`);
  });

  // Test 6: Bảo mật - mật khẩu đã được băm trong database
  await test('Bảo mật - mật khẩu đã được băm (không lưu văn bản thuần)', async () => {
    const pool = new Pool({ connectionString: TEST_DB_URL });
    try {
      const result = await pool.query(
        'SELECT password_hash FROM users WHERE username = $1',
        ['admin']
      );
      if (result.rows.length === 0) throw new Error('Admin user not found in database');
      const hash = result.rows[0].password_hash;
      if (!hash) throw new Error('Password hash is empty');
      if (!hash.startsWith('$2')) throw new Error(`Password hash doesn't look like bcrypt`);
      const isMatch = await bcrypt.compare('admin123', hash);
      if (!isMatch) throw new Error('bcrypt.compare should match for correct password');
      if (hash === 'admin123') throw new Error('Password is stored as plain text!');
    } finally {
      await pool.end();
    }
  });

  // Test 7: Đăng ký người dùng mới (register)
  await test('Đăng ký người dùng mới', async () => {
    const ts = Date.now();
    const res = await request('POST', '/api/auth/register', {
      username: `new_customer_${ts}`,
      email: `new_customer_${ts}@example.com`,
      password: 'password123',
    });
    if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
    if (!res.body.token) throw new Error('No token in response');
    if (res.body.user.role !== 'customer') throw new Error(`Expected default role customer, got ${res.body.user.role}`);
  });

  // Test 8: Đăng ký với username trùng lặp
  await test('Đăng ký với username trùng lặp (400)', async () => {
    const res = await request('POST', '/api/auth/register', {
      username: 'admin',
      email: 'different@example.com',
      password: 'password123',
    });
    if (res.status !== 400) throw new Error(`Expected 400, got ${res.status}`);
  });

  // Test 9: Đăng nhập sai mật khẩu
  await test('Đăng nhập sai mật khẩu (401)', async () => {
    const res = await request('POST', '/api/auth/login', {
      username: 'admin',
      password: 'wrong_password',
    });
    if (res.status !== 401) throw new Error(`Expected 401, got ${res.status}`);
  });

  // Test 10: requireAdmin - Admin có thể cập nhật role của user khác
  await test('Admin cập nhật role của customer thành admin', async () => {
    const res = await request('PUT', `/api/users/${customerUserId}/role`, { role: 'admin' }, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.body.user.role !== 'admin') throw new Error(`Expected role admin, got ${res.body.user.role}`);
    await request('PUT', `/api/users/${customerUserId}/role`, { role: 'customer' }, adminToken);
  });

  // Test 11: requireCustomer - Customer không thể truy cập API admin
  await test('Customer không thể truy cập API quản trị user (403)', async () => {
    const res = await request('GET', `/api/users/${adminUserId}`, null, customerToken);
    if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
  });

  // Test 12: GET /api/auth/me với token hợp lệ
  await test('Lấy thông tin user hiện tại (/api/auth/me)', async () => {
    const res = await request('GET', '/api/auth/me', null, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.body.user.username !== 'admin') throw new Error(`Expected username admin, got ${res.body.user.username}`);
  });

  console.log(`\n========================================`);
  console.log(`KẾT QUẢ: ${passed} passed, ${failed} failed`);
  console.log(`========================================`);

  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((err) => {
  console.error('Test runner error:', err);
  process.exit(1);
});