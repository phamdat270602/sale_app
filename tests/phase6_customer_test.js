const http = require('http');

const BASE_URL = 'http://localhost:3000';

let passed = 0;
let failed = 0;
let adminToken = null;
let customerToken = null;

function test(name, fn) {
  return fn().then(
    () => { passed += 1; console.log('  PASS: ' + name); },
    (err) => { failed += 1; console.log('  FAIL: ' + name + ' - ' + err.message); }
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
        ...(token ? { 'Authorization': 'Bearer ' + token } : {}),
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

async function runTests() {
  console.log('========================================');
  console.log('PHASE 6: Customer Interface');
  console.log('========================================\n');

  try {
    await setupTokens();

    await test('Customer xem danh sách sản phẩm (Public)', async () => {
      const res = await request('GET', '/api/products');
      if (res.status !== 200) throw new Error('Expected 200, got ' + res.status);
      if (!Array.isArray(res.body.products)) throw new Error('Response should contain products array');
      if (res.body.products.length === 0) throw new Error('Products list should not be empty');
      const hasPrice = res.body.products.some(function(p) { return typeof p.price === 'number'; });
      if (!hasPrice) throw new Error('Products should have price field');
    });

    await test('Customer xem chi tiết sản phẩm (Public)', async () => {
      const listRes = await request('GET', '/api/products');
      if (listRes.body.products.length === 0) throw new Error('No products available');
      const productId = listRes.body.products[0].id;

      const res = await request('GET', '/api/products/' + productId);
      if (res.status !== 200) throw new Error('Expected 200, got ' + res.status);
      if (!res.body.product) throw new Error('No product in response');
      if (typeof res.body.product.price !== 'number') throw new Error('Product should have numeric price');
      if (!res.body.product.name) throw new Error('Product should have name');
    });

    await test('Customer không thể truy cập /api/users (403 Forbidden)', async () => {
      const res = await request('GET', '/api/users', null, customerToken);
      if (res.status !== 403) throw new Error('Expected 403, got ' + res.status);
    });

    await test('Customer không thể tạo sản phẩm (403 Forbidden)', async () => {
      const res = await request('POST', '/api/products', {
        category_id: 1,
        name: 'Sản phẩm từ customer',
        price: 50000,
      }, customerToken);
      if (res.status !== 403) throw new Error('Expected 403, got ' + res.status);
    });

    await test('Customer không thể sửa sản phẩm (403 Forbidden)', async () => {
      const listRes = await request('GET', '/api/products');
      if (listRes.body.products.length === 0) throw new Error('No products available');
      const productId = listRes.body.products[0].id;

      const res = await request('PUT', '/api/products/' + productId, {
        name: 'Sửa bởi customer',
      }, customerToken);
      if (res.status !== 403) throw new Error('Expected 403, got ' + res.status);
    });

    await test('Không token không thể truy cập /api/users (401 Unauthorized)', async () => {
      const res = await request('GET', '/api/users');
      if (res.status !== 401) throw new Error('Expected 401, got ' + res.status);
    });

    await test('Không token không thể tạo sản phẩm (401 Unauthorized)', async () => {
      const res = await request('POST', '/api/products', {
        category_id: 1,
        name: 'Sản phẩm không token',
        price: 50000,
      });
      if (res.status !== 401) throw new Error('Expected 401, got ' + res.status);
    });
  } finally {
    // Không cần cleanup
  }

  console.log('\n========================================');
  console.log('KẾT QUẢ: ' + passed + ' passed, ' + failed + ' failed');
  console.log('========================================');
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(async (err) => {
  console.error('Test runner error:', err);
  process.exit(1);
});