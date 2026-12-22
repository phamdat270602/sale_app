/**
 * Phase 5: Inventory Management - Test Cases
 * Tương thích với STEP.md section 6.1.
 *
 * Test cases:
 * 1. Admin tạo dữ liệu sản phẩm kiểm thử có tồn kho ban đầu.
 * 2. Admin xem tồn kho sản phẩm.
 * 3. Admin nhập kho, tồn kho tăng và có lịch sử inbound.
 * 4. Admin xuất kho, tồn kho giảm và có lịch sử outbound.
 * 5. Admin xem/lọc lịch sử kho theo sản phẩm.
 * 6. Không cho phép xuất kho vượt số lượng tồn.
 * 7. Không cho phép số lượng nhập/xuất không hợp lệ.
 * 8. Customer không truy cập API kho.
 * 9. Không token không truy cập API kho.
 */

const http = require('http');
const path = require('path');
const { Pool } = require('../backend/node_modules/pg');
require('../backend/node_modules/dotenv').config({
  path: path.join(__dirname, '..', 'backend', '.env'),
});

const BASE_URL = 'http://localhost:3000';

let passed = 0;
let failed = 0;
let adminToken = null;
let customerToken = null;
let categoryId = null;
let productId = null;
const cleanupPool = new Pool({ connectionString: process.env.DATABASE_URL });

function test(name, fn) {
  return fn().then(
    () => { passed += 1; console.log(`  ✅ PASS: ${name}`); },
    (err) => { failed += 1; console.log(`  ❌ FAIL: ${name} - ${err.message}`); }
  );
}

function request(method, path, body, token) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const req = http.request({
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (err) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });

    req.on('error', reject);
    if (body !== undefined && body !== null) req.write(JSON.stringify(body));
    req.end();
  });
}

async function setupTokens() {
  const adminLogin = await request('POST', '/api/auth/login', {
    username: 'admin',
    password: 'admin123',
  });
  if (adminLogin.status !== 200 || !adminLogin.body.token) {
    throw new Error('Could not authenticate admin test account');
  }
  adminToken = adminLogin.body.token;

  const customerLogin = await request('POST', '/api/auth/login', {
    username: 'customer_test',
    password: 'customer123',
  });
  if (customerLogin.status !== 200 || !customerLogin.body.token) {
    throw new Error('Could not authenticate customer test account');
  }
  customerToken = customerLogin.body.token;
}

async function cleanup() {
  if (productId) {
    await cleanupPool.query('DELETE FROM inventory WHERE product_id = $1', [productId]);
    await request('DELETE', `/api/products/${productId}`, null, adminToken).catch(() => {});
  }
  if (categoryId) {
    await request('DELETE', `/api/categories/${categoryId}`, null, adminToken).catch(() => {});
  }
}

async function runTests() {
  console.log('========================================');
  console.log('PHASE 5: Inventory Management');
  console.log('========================================\n');

  try {
    await setupTokens();

    await test('Tạo dữ liệu sản phẩm có tồn kho ban đầu (Admin)', async () => {
      const ts = Date.now();
      const categoryResponse = await request('POST', '/api/categories', {
        name: `Danh mục kho test ${ts}`,
        description: 'Dữ liệu phục vụ kiểm thử kho',
      }, adminToken);
      if (categoryResponse.status !== 201) throw new Error(`Expected category 201, got ${categoryResponse.status}`);
      categoryId = categoryResponse.body.category.id;

      const productResponse = await request('POST', '/api/products', {
        category_id: categoryId,
        name: `Sản phẩm kho test ${ts}`,
        price: 100000,
        stock_quantity: 10,
      }, adminToken);
      if (productResponse.status !== 201) throw new Error(`Expected product 201, got ${productResponse.status}`);
      if (productResponse.body.product.stock_quantity !== 10) throw new Error('Expected initial stock 10');
      productId = productResponse.body.product.id;
    });

    await test('Hiển thị tồn kho sản phẩm chính xác', async () => {
      const response = await request('GET', `/api/products/${productId}`);
      if (response.status !== 200) throw new Error(`Expected 200, got ${response.status}`);
      if (response.body.product.stock_quantity !== 10) {
        throw new Error(`Expected stock 10, got ${response.body.product.stock_quantity}`);
      }
    });

    await test('Nhập kho tăng tồn và tạo lịch sử inbound (Admin)', async () => {
      const response = await request('POST', '/api/inventory/inbound', {
        product_id: productId,
        quantity: 15,
        note: 'Nhập thêm hàng kiểm thử',
      }, adminToken);
      if (response.status !== 201) throw new Error(`Expected 201, got ${response.status}`);
      if (response.body.product.stock_quantity !== 25) throw new Error('Expected stock 25 after inbound');
      if (response.body.inventory.change_type !== 'inbound') throw new Error('Expected inbound history type');
      if (response.body.inventory.quantity !== 15) throw new Error('Expected inbound quantity 15');
      if (response.body.inventory.previous_stock !== 10 || response.body.inventory.new_stock !== 25) {
        throw new Error('Inbound history stock values are incorrect');
      }
    });

    await test('Xuất kho giảm tồn và tạo lịch sử outbound (Admin)', async () => {
      const response = await request('POST', '/api/inventory/outbound', {
        product_id: productId,
        quantity: 7,
        note: 'Xuất hàng kiểm thử',
      }, adminToken);
      if (response.status !== 201) throw new Error(`Expected 201, got ${response.status}`);
      if (response.body.product.stock_quantity !== 18) throw new Error('Expected stock 18 after outbound');
      if (response.body.inventory.change_type !== 'outbound') throw new Error('Expected outbound history type');
      if (response.body.inventory.quantity !== 7) throw new Error('Expected outbound quantity 7');
      if (response.body.inventory.previous_stock !== 25 || response.body.inventory.new_stock !== 18) {
        throw new Error('Outbound history stock values are incorrect');
      }
    });

    await test('Lịch sử kho hiển thị đầy đủ inbound/outbound theo sản phẩm (Admin)', async () => {
      const response = await request('GET', `/api/inventory?product_id=${productId}`, null, adminToken);
      if (response.status !== 200) throw new Error(`Expected 200, got ${response.status}`);
      if (!Array.isArray(response.body.inventory)) throw new Error('Expected inventory array');
      if (response.body.inventory.length !== 2) throw new Error(`Expected 2 inventory records, got ${response.body.inventory.length}`);
      if (response.body.inventory.some((record) => record.product_id !== productId)) {
        throw new Error('History filter returned another product');
      }
      const types = response.body.inventory.map((record) => record.change_type);
      if (!types.includes('inbound') || !types.includes('outbound')) {
        throw new Error('Expected both inbound and outbound history records');
      }
    });

    await test('Không cho phép xuất kho vượt tồn (Admin)', async () => {
      const response = await request('POST', '/api/inventory/outbound', {
        product_id: productId,
        quantity: 19,
      }, adminToken);
      if (response.status !== 400) throw new Error(`Expected 400, got ${response.status}`);

      const productResponse = await request('GET', `/api/products/${productId}`);
      if (productResponse.body.product.stock_quantity !== 18) throw new Error('Stock changed after rejected outbound');
    });

    await test('Không cho phép số lượng nhập/xuất không hợp lệ (Admin)', async () => {
      const invalidInbound = await request('POST', '/api/inventory/inbound', {
        product_id: productId,
        quantity: 0,
      }, adminToken);
      if (invalidInbound.status !== 400) throw new Error(`Expected inbound 400, got ${invalidInbound.status}`);

      const invalidOutbound = await request('POST', '/api/inventory/outbound', {
        product_id: productId,
        quantity: -1,
      }, adminToken);
      if (invalidOutbound.status !== 400) throw new Error(`Expected outbound 400, got ${invalidOutbound.status}`);
    });

    await test('Customer không thể truy cập API kho (403 Forbidden)', async () => {
      const response = await request('POST', '/api/inventory/inbound', {
        product_id: productId,
        quantity: 1,
      }, customerToken);
      if (response.status !== 403) throw new Error(`Expected 403, got ${response.status}`);
    });

    await test('Không token không thể truy cập API kho (401 Unauthorized)', async () => {
      const response = await request('GET', '/api/inventory');
      if (response.status !== 401) throw new Error(`Expected 401, got ${response.status}`);
    });
  } finally {
    await cleanup();
    await cleanupPool.end();
  }

  console.log('\n========================================');
  console.log(`KẾT QUẢ: ${passed} passed, ${failed} failed`);
  console.log('========================================');
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(async (err) => {
  console.error('Test runner error:', err);
  await cleanup();
  await cleanupPool.end();
  process.exit(1);
});