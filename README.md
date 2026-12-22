# sale_app

Ứng dụng quản lý bán hàng đơn giản, được thiết kế dành cho người dùng có kiến thức kỹ thuật hạn chế (mẹ tác giả).

---

## 1. Tổng quan dự án

| Thông tin | Chi tiết |
|-----------|----------|
| **Tên dự án** | sale_app |
| **Mục đích** | Xây dựng hệ thống quản lý bán hàng đơn giản, thân thiện với người dùng, hỗ trợ mẹ tác giả quản lý hàng hóa bán lẻ (giày dép, dây đeo eo, mũ nón). |
| **Đối tượng sử dụng** | 1. **Admin (Quản trị viên)** – mẹ tác giả, có toàn quyền quản lý.<br>2. **Customer (Khách hàng)** – xem sản phẩm, giá và chi tiết sản phẩm, không được truy cập chức năng quản trị. |
| **Phạm vi chức năng** | Xác thực, quản lý sản phẩm, quản lý danh mục, quản lý kho hàng, quản lý đơn hàng, doanh thu, thống kê, quản lý khách hàng, hiển thị sản phẩm cho khách hàng. |
| **Yêu cầu đặc biệt** | Không tạo mã QR cho sản phẩm.<br>Không quản lý mã số thuế (TIN).<br>Phân quyền rõ ràng giữa Admin và Customer tại cả giao diện (UI) và backend.<br>Bảo mật và kiểm soát truy cập phải mở rộng được trong tương lai. |

---

## 2. Kiến trúc hệ thống

> **Lưu ý:** Đã chọn stack công nghệ (Flutter + Node.js + PostgreSQL). Backend Phase 1-6 (xác thực, phân quyền, danh mục, sản phẩm, kho hàng và giao diện khách hàng) đã được triển khai và kiểm thử. Các thành phần còn lại sẽ được phát triển trong các giai đoạn tiếp theo.

### 2.1 Mô tả tổng thể

Hệ thống được thiết kế theo mô hình phân lớp gồm ba thành phần chính: **Frontend**, **Backend** và **Database**. Các thành phần giao tiếp với nhau qua **API**.

### 2.2 Frontend (Giao diện người dùng)

- **Trạng thái:** Đã chọn công nghệ: **Flutter (Dart)** – chạy trên iOS, Android và Web browser từ một mã nguồn duy nhất.
- Vai trò: Hiển thị danh sách sản phẩm, chi tiết sản phẩm, giá sản phẩm cho khách hàng; cung cấp giao diện quản trị cho admin (đăng nhập, thêm/sửa/xóa sản phẩm, quản lý đơn hàng, thống kê...).
- Giao tiếp: Gọi các API backend qua HTTP/REST.

### 2.3 Backend (Xử lý nghiệp vụ)

- **Trạng thái:** Đã chọn công nghệ: **Node.js + Express** (JavaScript/TypeScript).
- Vai trò: Xử lý xác thực, phân quyền, quản lý sản phẩm/danh mục/kho/đơn hàng, tính toán doanh thu, cung cấp API cho frontend.
- Giao tiếp: Nhận yêu cầu từ frontend, truy vấn database, trả về dữ liệu định dạng JSON.

### 2.4 Database (Cơ sở dữ liệu)

- **Trạng thái:** Đã chọn công nghệ: **PostgreSQL**.
- Vai trò: Lưu trữ dữ liệu người dùng, sản phẩm, danh mục, đơn hàng, tồn kho, lịch sử giao dịch.
- Giao tiếp: Backend truy vấn và ghi dữ liệu vào database.

### 2.5 Xác thực (Authentication)

- **Trạng thái:** Đã chọn công nghệ: **JWT (JSON Web Token) + bcrypt**.
- Cơ chế: Đăng nhập bằng tên đăng nhập/email và mật khẩu. Mật khẩu phải được băm (hash) bằng bcrypt trước khi lưu vào database. Token JWT dùng để quản lý phiên làm việc.

### 2.6 Phân quyền (Authorization)

- **Trạng thái:** Đã chọn công nghệ: **RBAC (Role-Based Access Control) với middleware JWT**.
- Cơ chế: Hai vai trò: `admin` và `customer`. Middleware `authenticateToken` kiểm tra token, middleware `requireAdmin` chặn truy cập nếu không phải admin. Kiểm soát truy cập tại cả mức UI (Flutter ẩn/hiện menu) và mức API (Express từ chối yêu cầu không có quyền).

### 2.7 Giao tiếp giữa các thành phần

```mermaid
flowchart TD
    A[Khách hàng / Admin<br>Trình duyệt] <==>|HTTP/REST API| B[Backend<br>Xử lý nghiệp vụ]
    B <==>|Truy vấn / Ghi dữ liệu| C[(Database<br>Lưu trữ dữ liệu)]
```

---

## 3. Cấu trúc dự án

> **Lưu ý:** Cấu trúc thư mục dưới đây phản ánh trạng thái hiện tại của dự án. Backend Phase 1-5 đã được triển khai; frontend và các phase tiếp theo đang trong quá trình phát triển.

```
sale_app/
├── README.md                 # Tài liệu tổng quan dự án (file này)
├── STEP.md                   # Tài liệu theo dõi tiến độ phát triển
├── .gitattributes            # Cấu hình Git (line ending)
├── backend/                  # Mã nguồn backend (API, controllers, services, models...)
│   ├── auth/                 # Xác thực và phân quyền
│   ├── products/             # Quản lý sản phẩm
│   ├── categories/           # Quản lý danh mục
│   ├── inventory/            # Quản lý kho hàng
│   ├── orders/               # Quản lý đơn hàng
│   ├── customers/            # Quản lý khách hàng
│   ├── stats/                # Thống kê doanh thu
│   └── config/               # Cấu hình môi trường, kết nối database
├── frontend/                 # Mã nguồn frontend (giao diện người dùng)
│   ├── admin/                # Giao diện quản trị (Admin)
│   ├── customer/             # Giao diện khách hàng (Customer)
│   └── shared/               # Thành phần chung
├── database/                 # File migration, seed data, schema
├── docs/                     # Tài liệu kỹ thuật bổ sung
└── tests/                    # Kiểm thử tự động
```

### Vai trò các thư mục chính

| Thư mục | Vai trò |
|---------|---------|
| `backend/` | Chứa logic xử lý nghiệp vụ, API, xác thực, phân quyền, kết nối database. |
| `frontend/` | Chứa giao diện hiển thị, tách riêng Admin và Customer. |
| `database/` | Chứa định nghĩa bảng, quan hệ, migration và dữ liệu mẫu. |
| `docs/` | Lưu trữ tài liệu thiết kế, API specification, hướng dẫn triển khai. |
| `tests/` | Chứa kiểm thử đơn vị, kiểm thử tích hợp, kiểm thử bảo mật. |

## 4. Tài khoản & Phân quyền

Hệ thống có hai loại tài khoản với quyền hạn rõ ràng và biệt lập.

### 4.1 Admin (Quản trị viên – mẹ tác giả)

- Đăng nhập vào hệ thống.
- Truy cập tất cả chức năng quản trị.
- Thêm, sửa, xóa sản phẩm.
- Quản lý tên sản phẩm, hình ảnh, giá, tồn kho, danh mục.
- Quản lý kho hàng (nhập kho, xuất kho, lịch sử thay đổi).
- Quản lý đơn hàng (xem, cập nhật trạng thái).
- Theo dõi doanh thu và lịch sử bán hàng.
- Quản lý tài khoản khách hàng.
- Các chức năng hành chính khác trong phạm vi dự án.

### 4.2 Customer (Khách hàng)

- Đăng nhập vào hệ thống.
- Xem danh sách sản phẩm.
- Xem hình ảnh và thông tin sản phẩm.
- Xem giá sản phẩm.
- Xem chi tiết sản phẩm.
- **Không** truy cập các chức năng quản trị.
- **Không** được thêm, sửa, xóa sản phẩm.
- **Không** xem dữ liệu nội bộ như doanh thu, tồn kho quản trị, thông tin quản lý khác.

### 4.3 Bảng so sánh quyền hạn

| Chức năng | Admin | Customer |
|-----------|-------|----------|
| Đăng nhập | ✅ | ✅ |
| Xem danh sách sản phẩm | ✅ | ✅ |
| Xem chi tiết sản phẩm và giá | ✅ | ✅ |
| Thêm sản phẩm | ✅ | ❌ |
| Sửa sản phẩm | ✅ | ❌ |
| Xóa sản phẩm | ✅ | ❌ |
| Quản lý danh mục | ✅ | ❌ |
| Quản lý tồn kho / nhập kho / xuất kho | ✅ | ❌ |
| Quản lý đơn hàng | ✅ | ❌ |
| Xem doanh thu và thống kê bán hàng | ✅ | ❌ |
| Quản lý tài khoản khách hàng | ✅ | ❌ |
| Truy cập dữ liệu nội bộ quản trị | ✅ | ❌ |

## 5. Các tính năng chính

Dưới đây là danh sách tính năng và trạng thái thực hiện hiện tại.

| Tính năng | Mô tả | Trạng thái |
|-----------|-------|------------|
| **Authentication** | Đăng nhập, xác thực người dùng, băm mật khẩu. | Đã triển khai |
| **Product Management** | Thêm, sửa, xóa sản phẩm; quản lý tên, URL hình ảnh, giá, danh mục. | Đã triển khai và kiểm thử API |
| **Category Management** | Quản lý danh mục sản phẩm (giày dép, dây đeo eo, mũ nón...). | Đã triển khai và kiểm thử API |
| **Inventory Management** | Quản lý số lượng tồn kho, nhập kho, xuất kho, lịch sử thay đổi kho. | Đã triển khai và kiểm thử API |
| **Order Management** | Quản lý đơn hàng, cập nhật trạng thái đơn hàng. | Đã triển khai |
| **Sales Management** | Ghi nhận lịch sử bán hàng, liên kết đơn hàng với sản phẩm và khách hàng. | Đã triển khai |
| **Revenue Statistics** | Thống kê doanh thu theo thời gian, theo sản phẩm. | Đã triển khai |
| **Customer Management** | Quản lý tài khoản khách hàng. | Đã triển khai |
| **Product Display** | Hiển thị sản phẩm, hình ảnh, thông tin, giá cho khách hàng. | Đã triển khai và kiểm thử API |

## 6. Luồng hoạt động hệ thống

Dưới đây là các luồng vận hành chính của hệ thống. Các luồng này mô tả **thiết kế mục tiêu** và sẽ được cập nhật khi có mã nguồn thực tế.

### 6.1 Admin đăng nhập

```mermaid
sequenceDiagram
    participant Admin as Admin (người dùng)
    participant FE as Frontend
    participant BE as Backend
    participant DB as Database
    Admin->>FE: Nhập tên đăng nhập / mật khẩu
    FE->>BE: Gửi yêu cầu đăng nhập
    BE->>DB: Kiểm tra tài khoản và vai trò
    DB-->>BE: Trả về thông tin người dùng
    BE-->>FE: Trả về token phiên làm việc (nếu thành công)
    FE-->>Admin: Điều hướng đến trang quản trị
```

### 6.2 Admin thêm sản phẩm

```mermaid
sequenceDiagram
    participant Admin as Admin
    participant FE as Frontend
    participant BE as Backend
    participant DB as Database
    Admin->>FE: Nhập thông tin sản phẩm (tên, giá, danh mục, hình ảnh, số lượng)
    FE->>BE: Gửi yêu cầu tạo sản phẩm
    BE->>BE: Kiểm tra quyền Admin
    BE->>DB: Lưu sản phẩm vào bảng products
    BE-->>FE: Trả về kết quả thành công
    FE-->>Admin: Hiển thị sản phẩm mới trong danh sách
```

### 6.3 Admin cập nhật giá và số lượng

```mermaid
sequenceDiagram
    participant Admin as Admin
    participant FE as Frontend
    participant BE as Backend
    participant DB as Database
    Admin->>FE: Chọn sản phẩm, sửa giá và/hoặc số lượng tồn kho
    FE->>BE: Gửi yêu cầu cập nhật
    BE->>BE: Kiểm tra quyền Admin
    BE->>DB: Cập nhật bảng products / inventory
    BE-->>FE: Xác nhận cập nhật thành công
    FE-->>Admin: Hiển thị thông tin sản phẩm đã cập nhật
```

### 6.4 Khách hàng đăng nhập

```mermaid
sequenceDiagram
    participant Customer as Khách hàng
    participant FE as Frontend
    participant BE as Backend
    participant DB as Database
    Customer->>FE: Nhập tên đăng nhập / mật khẩu
    FE->>BE: Gửi yêu cầu đăng nhập
    BE->>DB: Kiểm tra tài khoản và vai trò (Customer)
    DB-->>BE: Trả về thông tin khách hàng
    BE-->>FE: Trả về token phiên làm việc
    FE-->>Customer: Điều hướng đến trang xem sản phẩm
```

### 6.5 Khách hàng xem sản phẩm và giá

```mermaid
sequenceDiagram
    participant Customer as Khách hàng
    participant FE as Frontend
    participant BE as Backend
    participant DB as Database
    Customer->>FE: Truy cập trang danh sách sản phẩm
    FE->>BE: Gọi API lấy sản phẩm (không yêu cầu quyền Admin)
    BE->>DB: Truy vấn bảng products và categories
    DB-->>BE: Trả về danh sách sản phẩm, giá, hình ảnh
    BE-->>FE: Trả về dữ liệu sản phẩm
    FE-->>Customer: Hiển thị danh sách sản phẩm và giá
```

### 6.6 Luồng xử lý đơn hàng

```mermaid
flowchart TD
    A[Khách hàng đặt hàng] --> B[Backend tạo đơn hàng]
    B --> C[Kiểm tra tồn kho]
    C -->|Đủ hàng| D[Ghi nhận đơn hàng, giảm tồn kho]
    C -->|Hết hàng| E[Thông báo hết hàng]
    D --> F[Cập nhật trạng thái đơn hàng]
    F --> G[Ghi nhận vào lịch sử bán hàng]
    G --> H[Cập nhật doanh thu]
```

### 6.7 Luồng cập nhật kho hàng

```mermaid
flowchart TD
    A[Admin nhập kho / xuất kho] --> B[Backend cập nhật bảng inventory]
    B --> C[Ghi nhận lịch sử thay đổi tồn kho]
    C --> D[Cập nhật số lượng tồn kho trong bảng products]
```

### 6.8 Luồng thống kê doanh thu

```mermaid
flowchart TD
    A[Admin truy cập trang thống kê] --> B[Backend truy vấn đơn hàng đã thanh toán]
    B --> C[Tính tổng doanh thu theo khoảng thời gian]
    C --> D[Hiển thị biểu đồ / báo cáo doanh thu]
```

---
---
## 7. Thiết kế cơ sở dữ liệu

> **Lưu ý:** Schema dưới đây đã được chạy trên PostgreSQL cho môi trường phát triển. Các thay đổi schema tiếp theo cần được bổ sung bằng migration để giữ môi trường nhất quán.

### 7.1 Các bảng dữ liệu chính

| Bảng | Trường chính | Mô tả |
|------|-------------|-------|
| `users` | id, username, email, password_hash, role, created_at, updated_at | Lưu thông tin tài khoản người dùng (Admin và Customer). |
| `categories` | id, name, description, created_at | Lưu danh mục sản phẩm (giày dép, dây đeo eo, mũ nón...). |
| `products` | id, category_id, name, description, price, image_url, stock_quantity, created_at, updated_at | Lưu thông tin sản phẩm. |
| `orders` | id, customer_id, total_amount, status, created_at, updated_at | Lưu thông tin đơn hàng. |
| `order_items` | id, order_id, product_id, quantity, unit_price, subtotal | Lưu chi tiết sản phẩm trong mỗi đơn hàng. |
| `inventory` | id, product_id, change_type, quantity, previous_stock, new_stock, created_at, note | Lưu lịch sử thay đổi tồn kho (nhập/xuất). |

### 7.2 Quan hệ giữa các bảng

- `users` 1:N `orders` (một khách hàng có nhiều đơn hàng).
- `categories` 1:N `products` (một danh mục có nhiều sản phẩm).
- `orders` 1:N `order_items` (một đơn hàng có nhiều chi tiết sản phẩm).
- `products` 1:N `order_items` (một sản phẩm có thể xuất hiện trong nhiều chi tiết đơn hàng).
- `products` 1:N `inventory` (một sản phẩm có nhiều bản ghi lịch sử tồn kho).

### 7.3 Cách dữ liệu được lưu trữ

Dữ liệu được lưu trữ dưới dạng các bảng quan hệ (relational database). Mối quan hệ giữa các bảng được thiết lập thông qua khóa ngoại (foreign key). Mật khẩu người dùng không lưu dưới dạng văn bản thuần mà phải được băm (hashed) trước khi lưu.

## 8. Bảo mật

| Khía cạnh | Mô tả |
|-----------|-------|
| **Xác thực** | Người dùng phải đăng nhập bằng tên đăng nhập/email và mật khẩu trước khi truy cập hệ thống. |
| **RBAC (Phân quyền theo vai trò)** | Hai vai trò: `Admin` và `Customer`. Mỗi vai trò có quyền hạn riêng biệt, được kiểm soát mã nguồn cứng. |
| **API Authorization** | Các API quản trị chỉ cho phép gọi khi người dùng có vai trò `Admin`. API khách hàng không được truy cập dữ liệu nội bộ quản trị. |
| **Băm mật khẩu** | Mật khẩu phải được băm bằng thuật toán an toàn (ví dụ: bcrypt, Argon2) trước khi lưu vào database. Không lưu mật khẩu văn bản thuần. |
| **Kiểm tra đầu vào (Input validation)** | Tất cả dữ liệu đầu vào từ người dùng phải được kiểm tra tính hợp lệ trước khi xử lý (định dạng, độ dài, giá trị cho phép...). |
| **Bảo vệ dữ liệu quản trị** | Dữ liệu doanh thu, tồn kho nội bộ, thông tin quản lý chỉ hiển thị cho Admin. Giao diện khách hàng hoàn toàn tách biệt và không hiện các thông tin này. |

## 9. Cài đặt & Khởi chạy

> **Lưu ý:** Backend Node.js/Express đã có mã nguồn nghiệp vụ cho Phase 3, Phase 4 và Phase 5. Frontend Flutter cùng các phase còn lại sẽ tiếp tục được phát triển theo `STEP.md`.

### 9.1 Yêu cầu môi trường

- **Flutter SDK** (phiên bản 3.x trở lên) – cho phát triển frontend iOS, Android và Web.
- **Node.js** (phiên bản 18.x trở lên) và **npm** – cho phát triển backend Express.
- **PostgreSQL** (phiên bản 14.x trở lên) – cơ sở dữ liệu quan hệ.
- **Git** – quản lý mã nguồn.
- Trình duyệt web (Chrome, Edge, Safari...) để chạy phiên bản Web của Flutter.

### 9.2 Cài đặt các gói phụ thuộc

```bash
# --- Backend (Node.js + Express) ---
cd backend
npm init -y
npm install express pg bcryptjs jsonwebtoken dotenv cors
npm install --save-dev nodemon

# --- Frontend (Flutter) ---
cd ../frontend
flutter pub get
```

> Lưu ý: Frontend Flutter sử dụng pubspec.yaml để quản lý dependencies, bạn cần cập nhật file đó với các gói như `http`, `provider`/`riverpod`, `shared_preferences`... sau khi tạo file pubspec.yaml.

### 9.3 Cấu hình môi trường

Sao chép `.env.example` thành `.env` trong thư mục backend và điền giá trị thực tế:

```env
# Cổng chạy ứng dụng backend
PORT=3000

# Môi trường chạy (development / production)
NODE_ENV=development

# Chuỗi kết nối PostgreSQL (thay đổi user, password, database name theo cài đặt của bạn)
DATABASE_URL=postgres://postgres:your_password@localhost:5432/sale_app

# Khóa bí mật cho JWT (đổi thành chuỗi ngẫu nhiên dài và bảo mật)
JWT_SECRET=your_super_secret_key_here_change_this

# Thời gian hết hạn token (giây)
JWT_EXPIRES_IN=86400

### 9.4 Khởi chạy backend

```bash
cd backend
# Chạy trong chế độ phát triển (tự động khởi động lại khi có thay đổi)
npx nodemon index.js

# Hoặc chạy bình thường
node index.js
```

Backend sẽ lắng nghe tại `http://localhost:3000` (hoặc cổng bạn cấu hình trong `.env`).

### 9.5 Khởi chạy frontend

```bash
cd frontend

# Chạy trên trình duyệt Web
flutter run -d web

# Chạy trên thiết bị Android (kết nối thiết bị hoặc khởi động emulator)
flutter run -d android

# Chạy trên thiết bị iOS (cần macOS và Xcode)
flutter run -d ios

# Kiểm tra thiết bị sẵn sàng
flutter devices

### 9.6 Khởi chạy database

1. Cài đặt và khởi động dịch vụ PostgreSQL.
2. Tạo database mới tên `sale_app`:
   ```bash
   psql -U postgres -c "CREATE DATABASE sale_app;"
   ```
3. Chạy file schema.sql để tạo các bảng:
   ```bash
   psql -U postgres -d sale_app -f database/schema.sql
   ```
4. Xác minh các bảng đã được tạo:
   ```bash
   psql -U postgres -d sale_app -c "\dt"

### 9.7 Tạo tài khoản Admin

Sau khi khởi chạy hệ thống, tạo tài khoản Admin đầu tiên (mẹ tác giả) bằng một trong các cách sau:

Tài khoản Admin đã được tạo sẵn qua script `backend/seed_admin.js`.

Chạy script seed admin:
```javascript
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function seedAdmin() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await pool.query(
    'INSERT INTO users (username, email, password_hash, role) VALUES ($1, $2, $3, $4) ON CONFLICT (username) DO NOTHING',
    ['admin', 'admin@example.com', hashedPassword, 'admin']
  );
  console.log('Đã tạo tài khoản Admin: admin / admin123');
  process.exit(0);
}

seedAdmin().catch(err => { console.error(err); process.exit(1); });
```

Chạy script:
```bash
cd backend
node seed_admin.js
```

### 9.8 Kiểm thử ứng dụng

1. Mở trình duyệt và truy cập địa chỉ frontend (Web: `http://localhost:61011` khi chạy `flutter run -d web`).
2. Đăng nhập bằng tài khoản Admin (`admin` / `admin123`), kiểm tra các chức năng quản trị.
3. Đăng nhập bằng tài khoản Customer, kiểm tra chỉ có thể xem sản phẩm và giá.
4. Thử truy cập trực tiếp các URL quản trị bằng tài khoản Customer, hệ thống phải từ chối (403 Forbidden).
5. Kiểm tra thêm/sửa/xóa sản phẩm; nhập kho, xuất kho và lịch sử kho bằng tài khoản Admin.
6. Kiểm tra trên thiết bị iOS/Android bằng `flutter run -d ios` hoặc `flutter run -d android`.

Có thể chạy các kiểm thử backend đã triển khai:

```bash
node ../tests/phase3_auth_test.js
node ../tests/phase4_product_test.js
node ../tests/phase5_inventory_test.js
```

API quản lý kho hiện có (đều yêu cầu JWT của Admin):

- `POST /api/inventory/inbound` — nhập kho, yêu cầu `product_id`, `quantity` và tùy chọn `note`.
- `POST /api/inventory/outbound` — xuất kho; từ chối nếu số lượng xuất vượt tồn kho.
- `GET /api/inventory?product_id={id}` — xem lịch sử nhập/xuất; `product_id` là tùy chọn.

## 10. Phát triển trong tương lai

Các tính năng có thể được mở rộng sau này (không nằm trong phạm vi hiện tại):

- Nhập xuất file Excel / PDF cho đơn hàng và báo cáo doanh thu.
- Gửi thông báo qua email khi đơn hàng thay đổi trạng thái.
- Tìm kiếm và lọc sản phẩm nâng cao.
- Quản lý nhiều cửa hàng / nhiều chi nhánh.
- Đánh giá và bình luận sản phẩm.
- Bảo mật hai yếu tố (2FA) cho tài khoản Admin.
- Sao lưu và khôi phục dữ liệu tự động.

---
*Tài liệu này sẽ được cập nhật liên tục khi dự án phát triển. Vui lòng参考 `STEP.md` để xem tiến độ phát triển chi tiết.*

*Lưu ý: Các thuật ngữ kỹ thuật được giữ bằng tiếng Anh để dễ dàng tham khảo và tra cứu.*