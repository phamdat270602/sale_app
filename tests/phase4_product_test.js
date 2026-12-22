/**
 * Phase 4: Product Management - Test Cases
 * Tương thích với STEP.md section 6.1 (bảng kiểm thử theo phase)
 * 
 * Test cases:
 * 1. Quản lý danh mục: Tạo danh mục mới (Admin)
 * 2. Quản lý danh mục: Lấy danh sách danh mục (Public)
 * 3. Quản lý danh mục: Cập nhật danh mục (Admin)
 * 4. Quản lý danh mục: Xóa danh mục (Admin)
 * 5. Thêm sản phẩm: Tạo sản phẩm mới (Admin)
 * 6. Xem sản phẩm: Lấy danh sách sản phẩm (Public)
 * 7. Xem sản phẩm: Lấy chi tiết sản phẩm (Public)
 * 8. Sửa sản phẩm và hình ảnh: Cập nhật thông tin sản phẩm/image_url (Admin)
 * 9. Quản lý giá: Cập nhật giá sản phẩm (Admin)
 * 10. Xóa sản phẩm: Xóa sản phẩm (Admin)
 * 11. Phân quyền: Customer không thể tạo sản phẩm (403)
 * 12. Phân quyền: Customer không thể xóa sản phẩm (403)
 * 13. Bảo mật: Truy cập API sản phẩm không có token (401)
 */

const http = require('http');

const BASE_URL = 'http://localhost:3000';

let passed = 0;
let failed = 0;
let adminToken = null;
let customerToken = null;
let categoryId = null;
let productId = null;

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

async function runTests() {
  console.log('========================================');
  console.log('PHASE 4: Product Management');
  console.log('========================================\n');

  // Setup: Login as Admin and Customer
  const adminLogin = await request('POST', '/api/auth/login', {
    username: 'admin',
    password: 'admin123',
  });
  adminToken = adminLogin.body.token;

  const customerLogin = await request('POST', '/api/auth/login', {
    username: 'customer_test',
    password: 'customer123',
  });
  if (customerLogin.status === 200) {
    customerToken = customerLogin.body.token;
  } else {
    await request('POST', '/api/auth/register', {
      username: 'customer_test',
      email: 'customer@example.com',
      password: 'customer123',
    }).catch(() => {});
    const clogin = await request('POST', '/api/auth/login', {
      username: 'customer_test',
      password: 'customer123',
    });
    customerToken = clogin.body.token;
  }

  // Test 1: Tạo danh mục mới (Admin)
  await test('Tạo danh mục mới (Admin)', async () => {
    const ts = Date.now();
    const res = await request('POST', '/api/categories', {
      name: `Danh mục test ${ts}`,
      description: 'Mô tả danh mục test',
    }, adminToken);
    if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
    if (!res.body.category) throw new Error('No category in response');
    if (res.body.category.name !== `Danh mục test ${ts}`) throw new Error('Category name mismatch');
    categoryId = res.body.category.id;
  });

  // Test 2: Lấy danh sách danh mục (Public)
  await test('Lấy danh sách danh mục (Public)', async () => {
    const res = await request('GET', '/api/categories');
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!Array.isArray(res.body.categories)) throw new Error('Response should contain categories array');
    if (res.body.categories.length === 0) throw new Error('Categories list should not be empty');
  });

  // Test 3: Cập nhật danh mục (Admin)
  await test('Cập nhật danh mục (Admin)', async () => {
    const ts = Date.now();
    const res = await request('PUT', `/api/categories/${categoryId}`, {
      name: `Danh mục đã cập nhật ${ts}`,
      description: 'Mô tả đã cập nhật',
    }, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.body.category.name !== `Danh mục đã cập nhật ${ts}`) throw new Error('Category name not updated');
  });

  // Test 4: Xóa danh mục (Admin) - Tạo danh mục tạm để xóa
  await test('Xóa danh mục (Admin)', async () => {
    const ts = Date.now();
    const createRes = await request('POST', '/api/categories', {
      name: `Danh mục tạm xóa ${ts}`,
      description: 'Sẽ bị xóa',
    }, adminToken);
    const tempCatId = createRes.body.category.id;

    const res = await request('DELETE', `/api/categories/${tempCatId}`, null, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);

    const getRes = await request('GET', `/api/categories/${tempCatId}`);
    if (getRes.status !== 404) throw new Error(`Expected 404 after deletion, got ${getRes.status}`);
  });

  // Test 5: Tạo sản phẩm mới (Admin)
  await test('Tạo sản phẩm mới (Admin)', async () => {
    const ts = Date.now();
    const res = await request('POST', '/api/products', {
      category_id: categoryId,
      name: `Sản phẩm test ${ts}`,
      description: 'Mô tả sản phẩm test',
      price: 100000,
      image_url: 'https://example.com/image.jpg',
      stock_quantity: 50,
    }, adminToken);
    if (res.status !== 201) throw new Error(`Expected 201, got ${res.status}`);
    if (!res.body.product) throw new Error('No product in response');
    if (res.body.product.name !== `Sản phẩm test ${ts}`) throw new Error('Product name mismatch');
    productId = res.body.product.id;
  });

  // Test 6: Lấy danh sách sản phẩm (Public)
  await test('Lấy danh sách sản phẩm (Public)', async () => {
    const res = await request('GET', '/api/products');
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!Array.isArray(res.body.products)) throw new Error('Response should contain products array');
    if (res.body.products.length === 0) throw new Error('Products list should not be empty');
  });

  // Test 7: Lấy chi tiết sản phẩm (Public)
  await test('Lấy chi tiết sản phẩm (Public)', async () => {
    const res = await request('GET', `/api/products/${productId}`);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (!res.body.product) throw new Error('No product in response');
    if (res.body.product.id !== productId) throw new Error('Product ID mismatch');
  });

  // Test 8: Cập nhật sản phẩm (Admin)
  await test('Cập nhật sản phẩm (Admin)', async () => {
    const ts = Date.now();
    const res = await request('PUT', `/api/products/${productId}`, {
      name: `Sản phẩm đã cập nhật ${ts}`,
      price: 150000,
      image_url: 'https://example.com/image-updated.jpg',
      stock_quantity: 30,
    }, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.body.product.name !== `Sản phẩm đã cập nhật ${ts}`) throw new Error('Product name not updated');
    if (res.body.product.price !== 150000) throw new Error('Product price not updated');
    if (res.body.product.image_url !== 'https://example.com/image-updated.jpg') throw new Error('Product image URL not updated');
    if (res.body.product.stock_quantity !== 30) throw new Error('Product stock not updated');
  });

  // Test 9: Cập nhật giá sản phẩm (Admin)
  await test('Cập nhật giá sản phẩm (Admin)', async () => {
    const res = await request('PUT', `/api/products/${productId}`, {
      price: 200000,
    }, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    if (res.body.product.price !== 200000) throw new Error('Product price not updated to 200000');
  });

  // Test 10: Xóa sản phẩm (Admin)
  await test('Xóa sản phẩm (Admin)', async () => {
    const res = await request('DELETE', `/api/products/${productId}`, null, adminToken);
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);

    const getRes = await request('GET', `/api/products/${productId}`);
    if (getRes.status !== 404) throw new Error(`Expected 404 after deletion, got ${getRes.status}`);
  });

  // Test 11: Customer không thể tạo sản phẩm (403)
  await test('Customer không thể tạo sản phẩm (403 Forbidden)', async () => {
    const res = await request('POST', '/api/products', {
      category_id: categoryId,
      name: 'Sản phẩm của customer',
      price: 50000,
    }, customerToken);
    if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
  });

  // Test 12: Customer không thể xóa sản phẩm (403)
  await test('Customer không thể xóa sản phẩm (403 Forbidden)', async () => {
    const res = await request('DELETE', `/api/products/${productId}`, null, customerToken);
    if (res.status !== 403) throw new Error(`Expected 403, got ${res.status}`);
  });

  // Test 13: Bảo mật - Truy cập API sản phẩm không có token (401)
  await test('Bảo mật - Truy cập API tạo sản phẩm không có token (401)', async () => {
    const res = await request('POST', '/api/products', {
      category_id: categoryId,
      name: 'Sản phẩm không token',
      price: 50000,
    });
    if (res.status !== 401) throw new Error(`Expected 401, got ${res.status}`);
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