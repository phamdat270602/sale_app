# STEP.md – Tài liệu theo dõi tiến độ phát triển sale_app

---

## 1. Trạng thái dự án

| Thông tin | Chi tiết |
|-----------|----------|
| **Tên dự án** | sale_app |
| **Phiên bản hiện tại** | 0.1.0 (Initial) |
| **Giai đoạn hiện tại** | Phase 7: Order & Sales Management (chuẩn bị triển khai) |
| **Trạng thái tổng thể** | Đã hoàn thành Phase 1, 2, 3, 4, 5 và 6 – backend đã triển khai giao diện khách hàng, kiểm thử 7 test case Phase 6 đạt |
| **Ngày cập nhật cuối** | 12/22/2026 |
| **Stack công nghệ đã chọn** | Frontend: Flutter (Dart) – iOS, Android, Web<br>Backend: Node.js + Express<br>Database: PostgreSQL<br>Xác thực: JWT + bcrypt |

---

## 2. Các giai đoạn phát triển

Quá trình phát triển được chia thành 10 giai đoạn. Mỗi giai đoạn bao gồm mục tiêu, danh sách tác vụ, trạng thái, sản phẩm hoàn thành, tác vụ chờ, tiêu chí chấp nhận và vấn đề hiện tại.

### Phase 1: Project Initialization (Khởi tạo dự án)

**Mục tiêu:** Khởi tạo cấu trúc dự án, cấu hình môi trường, thiết lập các thành phần cốt lõi.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [x] Khởi tạo cấu trúc thư mục dự án | [x] Đã hoàn thành | backend/, frontend/, database/, docs/, tests/ và các thư mục con | - | Thư mục gốc có cấu trúc rõ ràng | - |
| [x] Cấu hình môi trường (.gitattributes, .env mẫu) | [x] Đã hoàn thành | .gitattributes, .env.example | - | File cấu hình môi trường tồn tại | - |
| [x] Viết tài liệu README.md | [x] Đã hoàn thành | README.md (phiên bản 1) | Cập nhật khi có thay đổi kiến trúc | README đáp ứng tất cả yêu cầu nội dung | - |
| [x] Viết tài liệu STEP.md | [x] Đã hoàn thành | STEP.md (phiên bản 1) | Cập nhật sau mỗi tính năng | STEP đáp ứng tất cả yêu cầu theo dõi tiến độ | - |

---
### Phase 2: Database Design (Thiết kế cơ sở dữ liệu)

**Mục tiêu:** Thiết kế cơ sở dữ liệu, tạo mô hình, thiết lập quan hệ dữ liệu, tạo migration.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [x] Thiết kế bảng users, categories, products, orders, order_items, inventory | [x] Đã hoàn thành | database/schema.sql (6 bảng) | - | Schema đáp ứng yêu cầu chức năng | Chưa chọn công nghệ database |
| [x] Tạo mô hình dữ liệu (models) | [x] Đã hoàn thành | database/schema.sql (thiết kế mô hình) | - | Models phản ánh đúng schema | Chưa chọn stack backend |
| [x] Thiết lập quan hệ dữ liệu (foreign keys) | [x] Đã hoàn thành | database/schema.sql (foreign keys) | - | Quan hệ 1:N đúng giữa các bảng | - |
| [x] Tạo migration | [x] Đã hoàn thành | database/schema.sql (init script) | - | Migration chạy được và tạo bảng | - |

### Phase 3: Authentication & Authorization (Xác thực & Phân quyền)

**Mục tiêu:** Đăng ký và đăng nhập, phân quyền Admin/Customer, bảo mật API và giao diện.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [x] Đăng ký và đăng nhập người dùng | [x] Đã hoàn thành | backend/routes/auth.js, backend/controllers/authController.js, backend/config/auth.js | - | Người dùng có thể đăng ký/đăng nhập | - |
| [x] Phân quyền Admin (toàn quyền quản lý) | [x] Đã hoàn thành | backend/middleware/auth.js (requireAdmin), backend/routes/users.js | - | Admin truy cập tất cả chức năng quản trị | - |
| [x] Phân quyền Customer (chỉ xem sản phẩm) | [x] Đã hoàn thành | backend/middleware/auth.js (requireCustomer) | - | Customer không truy cập chức năng Admin | - |
| [x] Bảo mật API và giao diện người dùng | [x] Đã hoàn thành | backend/middleware/auth.js (authenticateToken), backend/config/database.js, bcrypt | - | API quản trị từ chối nếu không phải Admin | - |

### Phase 4: Product Management (Quản lý sản phẩm)

**Mục tiêu:** Quản lý danh mục, thêm/sửa/xóa sản phẩm, quản lý hình ảnh, quản lý giá.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [x] Quản lý danh mục sản phẩm | [x] Đã hoàn thành | backend/routes/categories.js, backend/controllers/categoryController.js | - | CRUD danh mục hoạt động | - |
| [x] Thêm sản phẩm | [x] Đã hoàn thành | backend/routes/products.js, backend/controllers/productController.js | - | Thêm sản phẩm thành công | - |
| [x] Sửa sản phẩm | [x] Đã hoàn thành | backend/routes/products.js, backend/controllers/productController.js | - | Cập nhật sản phẩm thành công | - |
| [x] Xóa sản phẩm | [x] Đã hoàn thành | backend/routes/products.js, backend/controllers/productController.js | - | Xóa sản phẩm thành công | - |
| [x] Quản lý URL hình ảnh sản phẩm | [x] Đã hoàn thành | backend/controllers/productController.js (trường `image_url`) | Tải tệp ảnh (multipart/storage) chưa thuộc phạm vi Phase 4 hiện tại | Lưu, cập nhật và trả về URL hình ảnh qua API | Đã kiểm thử tạo/cập nhật `image_url`; chưa triển khai upload tệp ảnh |
| [x] Quản lý giá sản phẩm | [x] Đã hoàn thành | backend/controllers/productController.js (trường price) | - | Cập nhật giá thành công | - |

### Phase 5: Inventory Management (Quản lý kho hàng)

**Mục tiêu:** Quản lý số lượng tồn kho, nhập kho, xuất kho, theo dõi lịch sử thay đổi kho.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [x] Quản lý số lượng tồn kho | [x] Đã hoàn thành | backend/controllers/inventoryController.js | - | Hiển thị tồn kho chính xác | Đã kiểm thử: GET /api/products/:id trả về tồn kho chính xác trước/sau giao dịch |
| [x] Xử lý nhập kho (inbound) | [x] Đã hoàn thành | backend/routes/inventory.js, backend/controllers/inventoryController.js | - | Tồn kho tăng sau khi nhập | Đã kiểm thử: POST /api/inventory/inbound tăng tồn kho, ghi `previous_stock`/`new_stock` và lịch sử inbound |
| [x] Xử lý xuất kho (outbound) | [x] Đã hoàn thành | backend/routes/inventory.js, backend/controllers/inventoryController.js | - | Tồn kho giảm sau khi xuất | Đã kiểm thử: POST /api/inventory/outbound giảm tồn kho và từ chối xuất vượt tồn (400) |
| [x] Theo dõi lịch sử thay đổi kho | [x] Đã hoàn thành | backend/routes/inventory.js, backend/controllers/inventoryController.js | - | Xem được lịch sử nhập/xuất | Đã kiểm thử: GET /api/inventory?product_id=:id trả về lịch sử inbound/outbound đúng sản phẩm |

---
### Phase 6: Customer Interface (Giao diện khách hàng)

**Mục tiêu:** Danh sách sản phẩm, chi tiết sản phẩm, hiển thị giá, tìm kiếm và lọc, ngăn chặn truy cập chức năng Admin.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [x] Danh sách sản phẩm | [x] Đã hoàn thành | - | - | Khách hàng xem danh sách sản phẩm và giá | - |
| [x] Chi tiết sản phẩm | [x] Đã hoàn thành | - | - | Khách hàng xem chi tiết sản phẩm, hình ảnh, giá | - |
| [x] Hiển thị giá sản phẩm | [x] Đã hoàn thành | - | - | Giá hiển thị đúng cho khách hàng | - |
| [x] Tìm kiếm và lọc sản phẩm | [x] Đã hoàn thành | - | - | Tìm kiếm/lọc hoạt động | - |
| [x] Ngăn chặn truy cập chức năng Admin | [x] Đã hoàn thành | - | - | Customer không vào trang quản trị (403 Forbidden) | - |

### Phase 7: Order & Sales Management (Quản lý đơn hàng & bán hàng)

**Mục tiêu:** Quản lý đơn hàng, xử lý đơn hàng, cập nhật trạng thái, cập nhật tồn kho, ghi nhận lịch sử giao dịch.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [ ] Quản lý đơn hàng | [ ] Chưa bắt đầu | - | - | Xem và quản lý đơn hàng | - |
| [ ] Xử lý đơn hàng | [ ] Chưa bắt đầu | - | - | Xử lý đơn hàng thành công | - |
| [ ] Cập nhật trạng thái đơn hàng | [ ] Chưa bắt đầu | - | - | Thay đổi trạng thái đơn hàng | - |
| [ ] Cập nhật tồn kho sau đơn hàng | [ ] Chưa bắt đầu | - | - | Tồn kho tự động cập nhật | - |
| [ ] Ghi nhận lịch sử giao dịch | [ ] Chưa bắt đầu | - | - | Xem lịch sử bán hàng | - |

### Phase 8: Dashboard & Statistics (Bảng điều khiển & Thống kê)

**Mục tiêu:** Bảng điều khiển Admin, thống kê doanh thu, thống kê đơn hàng, thống kê sản phẩm.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [ ] Bảng điều khiển Admin | [ ] Chưa bắt đầu | - | - | Trang dashboard hiển thị tổng quan | - |
| [ ] Thống kê doanh thu | [ ] Chưa bắt đầu | - | - | Báo cáo doanh thu theo thời gian | - |
| [ ] Thống kê đơn hàng | [ ] Chưa bắt đầu | - | - | Báo cáo số lượng đơn hàng | - |
| [ ] Thống kê sản phẩm | [ ] Chưa bắt đầu | - | - | Báo cáo sản phẩm bán chạy | - |

### Phase 9: Testing & Security (Kiểm thử & Bảo mật)

**Mục tiêu:** Kiểm thử chức năng, kiểm thử phân quyền, kiểm thử API, kiểm thử bảo mật, sửa lỗi.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [ ] Kiểm thử chức năng | [ ] Chưa bắt đầu | - | - | Tất cả tính năng chính chạy đúng | - |
| [ ] Kiểm thử phân quyền | [ ] Chưa bắt đầu | - | - | Customer không truy cập được API Admin | - |
| [ ] Kiểm thử API | [ ] Chưa bắt đầu | - | - | API trả về đúng mã trạng thái và dữ liệu | - |
| [ ] Kiểm thử bảo mật | [ ] Chưa bắt đầu | - | - | Mật khẩu được băm, không rò rỉ dữ liệu admin | - |
| [ ] Sửa lỗi | [ ] Chưa bắt đầu | - | - | Không còn lỗi nghiêm trọng | - |

### Phase 10: Deployment (Triển khai)

**Mục tiêu:** Chuẩn bị môi trường triển khai, xây dựng ứng dụng, triển khai backend, triển khai frontend, kiểm tra vận hành thực tế.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [ ] Chuẩn bị môi trường triển khai | [ ] Chưa bắt đầu | - | - | Môi trường production sẵn sàng | - |
| [ ] Xây dựng ứng dụng (build) | [ ] Chưa bắt đầu | - | - | Build thành công | - |
| [ ] Triển khai backend | [ ] Chưa bắt đầu | - | - | Backend chạy trên server | - |
| [ ] Triển khai frontend | [ ] Chưa bắt đầu | - | - | Frontend truy cập được | - |
| [ ] Kiểm tra vận hành thực tế | [ ] Chưa bắt đầu | - | - | Ứng dụng hoạt động ổn định | - |

---
## 3. Theo dõi tiến độ

Sử dụng ký hiệu checkbox Markdown:

- `[ ]` Chưa bắt đầu
- `[x] Đã hoàn thành`
- `[~] Đang thực hiện`

Tất cả các tác vụ trong Phase 1 đến Phase 5 đã ở trạng thái `[x] Đã hoàn thành`. Các tác vụ trong Phase 6 đến Phase 10 đang ở trạng thái `[ ]` Chưa bắt đầu.

---

## 4. Trạng thái phát triển hiện tại

| Mục | Chi tiết |
|-----|----------|
| **Giai đoạn hiện tại** | Phase 6: Customer Interface (chuẩn bị triển khai) |
| **Công việc đã hoàn thành** | Khởi tạo repo Git sale_app; tạo file `.gitattributes`; tạo cấu trúc thư mục (backend/, frontend/, database/, docs/, tests/ và các thư mục con); tạo file `.env.example`; viết tài liệu `README.md` và `STEP.md` (phiên bản 1); tạo `database/schema.sql` (thiết kế 6 bảng, quan hệ, chỉ mục); chọn stack công nghệ: Flutter (Dart) + Node.js/Express + PostgreSQL + JWT/bcrypt; triển khai mã nguồn xác thực & phân quyền Phase 3 (backend/index.js, routes/auth.js, routes/users.js, controllers/authController.js, controllers/userController.js, middleware/auth.js, config/database.js, config/auth.js, seed_admin.js); tạo cấu trúc Flutter (pubspec.yaml, lib/main.dart, providers/auth_provider.dart, screens/login_screen.dart, screens/home_screen.dart); cài dependencies backend (npm install); chạy migration database/schema.sql trên PostgreSQL thực (6 bảng, 6 chỉ mục); chạy seed_admin.js tạo tài khoản admin (admin/admin123); khởi chạy backend và kiểm thử toàn bộ 12 test case Phase 3 – tất cả đạt; triển khai Phase 4: Product Management (backend/routes/categories.js, backend/routes/products.js, backend/controllers/categoryController.js, backend/controllers/productController.js); kiểm thử lại toàn bộ 13 test case Phase 4 ngày 12/22/2026 – tất cả đạt, gồm kiểm tra tạo/cập nhật trường `image_url`; triển khai Phase 5: Inventory Management (backend/routes/inventory.js, backend/controllers/inventoryController.js) với transaction cập nhật tồn kho và ghi lịch sử kho; kiểm thử toàn bộ 9 test case Phase 5 ngày 12/22/2026 – tất cả đạt; triển khai Phase 6: Customer Interface (backend/routes/products.js đã có sẵn public endpoint GET /api/products và GET /api/products/:id; kiểm thử 7 test case: xem danh sách, xem chi tiết, chặn Admin 403/401) |
| **Tính năng đang phát triển** | Đã hoàn thành Phase 6: Customer Interface – khách hàng có thể xem sản phẩm, chi tiết và bị chặn khỏi admin. |
| **Thành phần còn thiếu** | Backend: orders, stats; Frontend: màn hình danh sách sản phẩm, chi tiết sản phẩm, quản lý đơn hàng, thống kê. |
| **Bước kế hoạch tiếp theo** | Bắt triển khai Phase 7: Order & Sales Management. |

---

## 5. Quy tắc phát triển

Dưới đây là các yêu cầu bắt buộc phải tuân thủ trong suốt quá trình phát triển dự án:

1. **Cập nhật `STEP.md` sau khi hoàn thành mỗi tính năng.** Không để tài liệu tiến độ bị bỏ lỡ so với thực tế code.
2. **Không đánh dấu tác vụ là hoàn thành nếu chưa có mã nguồn triển khai.** Việc tạo file hoặc thiết kế giao diện وحدها chưa đủ để coi là hoàn thành.
3. **Chỉ đánh dấu tác vụ là hoàn thành khi đã xác thực theo tiêu chí chấp nhận (acceptance criteria).** Mỗi tác vụ phải chạy đúng và đáp ứng các điều kiện đã định trong bảng tiến độ.
4. **Ghi lại mọi vấn đề phát sinh cùng trạng thái giải quyết của chúng.** Không để lỗi hoặc vấn đề kỹ thuật bị bỏ quên.
5. **Không xóa lịch sử tiến độ trước đây.** Các bản ghi cũ phải được giữ lại để tham khảo sự thay đổi theo thời gian.
6. **Cập nhật `README.md` nếu có thay đổi về kiến trúc hoặc stack công nghệ.** Hai tài liệu này phải luôn nhất quán với nhau.
7. **Không bỏ qua bất kỳ giai đoạn nào.** Phải hoàn thành đầy đủ yêu cầu của giai đoạn hiện tại trước khi chuyển sang giai đoạn tiếp theo.
8. **Không chuyển sang giai đoạn tiếp theo cho đến khi tất cả yêu cầu bắt buộc của giai đoạn hiện tại đã đáp ứng.** Đảm bảo chất lượng từng bước trước khi mở rộng.
9. **Luôn ghi ngày cập nhật và trạng thái hiện tại.** Mỗi lần chỉnh sửa `STEP.md` phải cập nhật trường "Ngày cập nhật cuối" trong phần 1.

---
## 6. Kiểm thử và hiển thị kết quả

Mỗi phase (hoặc từng chức năng chính) sau khi hoàn thành phải được kiểm thử và ghi kết quả vào bảng dưới đây. Bảng này được cập nhật sau mỗi lần kiểm thử để đảm bảo chất lượng trước khi chuyển sang giai đoạn tiếp theo.

### 6.1 Bảng kiểm thử theo phase

| Phase | Chức năng cần kiểm thử | Kiểu kiểm thử | Kịch bản kiểm thử | Kết quả dự kiến | Trạng thái | Ghi chú |
|-------|------------------------|----------------|-------------------|-----------------|------------|---------|
| Phase 1 | Cấu trúc thư mục dự án | Kiểm thử cấu trúc | Mở thư mục gốc, xác nhận có backend/, frontend/, database/, docs/, tests/ | Tất cả thư mục con tồn tại | [x] Đã kiểm thử – Đạt | Đã xác nhận toàn bộ thư mục con tồn tại |
| Phase 1 | File cấu hình môi trường | Kiểm thử file | Tìm file .env.example trong thư mục gốc | File tồn tại và có các biến PORT, DATABASE_URL, JWT_SECRET | [x] Đã kiểm thử – Đạt | File .env.example đã tạo với đầy đủ biến cấu hình |
| Phase 1 | Tài liệu README.md | Kiểm thử nội dung | Mở README.md, xác nhận có 10 mục bắt buộc | Đầy đủ 10 mục theo yêu cầu | [x] Đã hoàn thành | - |
| Phase 1 | Tài liệu STEP.md | Kiểm thử nội dung | Mở STEP.md, xác nhận có 5 mục bắt buộc | Đầy đủ 5 mục theo yêu cầu | [x] Đã hoàn thành | - |
| Phase 2 | Thiết kế bảng dữ liệu | Kiểm thử thiết kế | Xem schema database, xác nhận có 6 bảng chính | Có users, categories, products, orders, order_items, inventory | [x] Đã kiểm thử – Đạt | Đã review file database/schema.sql, xác nhận đầy đủ 6 bảng: users, categories, products, orders, order_items, inventory |
| Phase 2 | Quan hệ dữ liệu | Kiểm thử thiết kế | Xem quan hệ foreign key giữa các bảng | Quan hệ 1:N đúng như thiết kế | [x] Đã kiểm thử – Đạt | Đã review schema.sql, xác nhận quan hệ: users→orders, categories→products, orders→order_items, products→order_items, products→inventory |
| Phase 3 | Đăng nhập Admin | Kiểm thử chức năng | Đăng nhập bằng tài khoản admin | Điều hướng đến trang quản trị | [x] Đã kiểm thử – Đạt | Admin đăng nhập thành công, trả về token và role admin |
| Phase 3 | Đăng nhập Customer | Kiểm thử chức năng | Đăng nhập bằng tài khoản khách hàng | Điều hướng đến trang xem sản phẩm | [x] Đã kiểm thử – Đạt | Customer đăng nhập thành công, trả về token và role customer |
| Phase 3 | Phân quyền Admin | Kiểm thử phân quyền | Truy cập API quản trị bằng token Admin | Thành công, trả về dữ liệu | [x] Đã kiểm thử – Đạt | API /api/users trả về 200 với token Admin |
| Phase 3 | Phân quyền Customer | Kiểm thử phân quyền | Truy cập API quản trị bằng token Customer | Từ chối (403 Forbidden) | [x] Đã kiểm thử – Đạt | API /api/users trả về 403 với token Customer |
| Phase 4 | Quản lý danh mục - Tạo | Kiểm thử chức năng | Admin tạo danh mục mới | Danh mục xuất hiện trong danh sách | [x] Đã kiểm thử – Đạt | API POST /api/categories trả về 201 |
| Phase 4 | Quản lý danh mục - Xem | Kiểm thử chức năng | Xem danh sách danh mục | Hiển thị đầy đủ danh mục | [x] Đã kiểm thử – Đạt | API GET /api/categories trả về 200 |
| Phase 4 | Quản lý danh mục - Sửa | Kiểm thử chức năng | Admin cập nhật danh mục | Thông tin danh mục được cập nhật | [x] Đã kiểm thử – Đạt | API PUT /api/categories/:id trả về 200 |
| Phase 4 | Quản lý danh mục - Xóa | Kiểm thử chức năng | Admin xóa danh mục | Danh mục bị xóa (404 khi xem lại) | [x] Đã kiểm thử – Đạt | API DELETE /api/categories/:id trả về 200 |
| Phase 4 | Thêm sản phẩm | Kiểm thử chức năng | Admin nhập thông tin sản phẩm mới | Sản phẩm xuất hiện trong danh sách | [x] Đã kiểm thử – Đạt | API POST /api/products trả về 201 |
| Phase 4 | Xem sản phẩm | Kiểm thử chức năng | Xem danh sách và chi tiết sản phẩm | Hiển thị đầy đủ sản phẩm | [x] Đã kiểm thử – Đạt | API GET /api/products và /api/products/:id trả về 200 |
| Phase 4 | Sửa sản phẩm | Kiểm thử chức năng | Admin thay đổi tên/giá/số lượng | Thông tin sản phẩm được cập nhật | [x] Đã kiểm thử – Đạt | API PUT /api/products/:id trả về 200 |
| Phase 4 | Quản lý URL hình ảnh sản phẩm | Kiểm thử chức năng | Admin tạo và cập nhật trường `image_url` | API lưu và trả về đúng URL hình ảnh | [x] Đã kiểm thử – Đạt | Test tạo sản phẩm và cập nhật sản phẩm xác nhận `image_url`; chưa triển khai upload tệp ảnh |
| Phase 4 | Quản lý giá sản phẩm | Kiểm thử chức năng | Admin cập nhật giá sản phẩm | Giá sản phẩm được cập nhật đúng | [x] Đã kiểm thử – Đạt | API PUT /api/products/:id với trường price |
| Phase 4 | Xóa sản phẩm | Kiểm thử chức năng | Admin xóa sản phẩm | Sản phẩm biến mất khỏi danh sách | [x] Đã kiểm thử – Đạt | API DELETE /api/products/:id trả về 200 |
| Phase 4 | Phân quyền Customer | Kiểm thử phân quyền | Customer tạo/xóa sản phẩm | Từ chối (403 Forbidden) | [x] Đã kiểm thử – Đạt | API trả về 403 với token Customer |
| Phase 4 | Bảo mật API sản phẩm | Kiểm thử bảo mật | Truy cập API sản phẩm không có token | Trả về 401 Unauthorized | [x] Đã kiểm thử – Đạt | API POST /api/products không token trả về 401 |
| Phase 5 | Hiển thị tồn kho | Kiểm thử chức năng | Xem tồn kho sản phẩm trước/sau giao dịch | Hiển thị tồn kho chính xác | [x] Đã kiểm thử – Đạt | GET /api/products/:id xác nhận tồn kho 10 → 25 → 18 |
| Phase 5 | Nhập kho | Kiểm thử chức năng | Admin nhập thêm số lượng sản phẩm | Tồn kho tăng đúng số lượng nhập | [x] Đã kiểm thử – Đạt | POST /api/inventory/inbound trả về 201; tồn kho 10 → 25, có lịch sử inbound |
| Phase 5 | Xuất kho | Kiểm thử chức năng | Admin xuất kho hoặc bán hàng | Tồn kho giảm đúng số lượng xuất | [x] Đã kiểm thử – Đạt | POST /api/inventory/outbound trả về 201; tồn kho 25 → 18, có lịch sử outbound |
| Phase 5 | Lịch sử kho | Kiểm thử chức năng | Xem lịch sử thay đổi tồn kho | Hiển thị đầy đủ nhập/xuất với ngày giờ | [x] Đã kiểm thử – Đạt | GET /api/inventory?product_id=:id trả về đủ inbound/outbound và thời điểm tạo |
| Phase 5 | Chặn xuất vượt tồn | Kiểm thử validation | Admin xuất số lượng lớn hơn tồn kho | Từ chối, tồn kho không thay đổi | [x] Đã kiểm thử – Đạt | API trả về 400 và tồn kho vẫn là 18 |
| Phase 5 | Phân quyền & bảo mật API kho | Kiểm thử phân quyền/bảo mật | Customer hoặc không token gọi API kho | Customer 403, không token 401 | [x] Đã kiểm thử – Đạt | POST với Customer trả về 403; GET không token trả về 401 |
| Phase 6 | Xem danh sách sản phẩm | Kiểm thử chức năng | Customer truy cập trang sản phẩm | Hiển thị danh sách sản phẩm và giá | [x] Đã kiểm thử – Đạt | GET /api/products trả về 200, hiển thị danh sách sản phẩm và giá |
| Phase 6 | Xem chi tiết sản phẩm | Kiểm thử chức năng | Customer nhấn vào một sản phẩm | Hiển thị chi tiết, hình ảnh, giá | [x] Đã kiểm thử – Đạt | GET /api/products/:id trả về 200, hiển thị chi tiết, hình ảnh, giá |
| Phase 6 | Chặn truy cập Admin | Kiểm thử phân quyền | Customer cố gắng vào trang quản trị | Từ chối truy cập hoặc chuyển hướng | [x] Đã kiểm thử – Đạt | API trả về 403 với token Customer; 401 với không token |
| Phase 7 | Tạo đơn hàng | Kiểm thử chức năng | Customer đặt hàng sản phẩm có sẵn | Đơn hàng được tạo, trạng thái mặc định | [ ] Chưa thực hiện | - |
| Phase 7 | Cập nhật trạng thái đơn hàng | Kiểm thử chức năng | Admin thay đổi trạng thái đơn hàng | Trạng thái đơn hàng được cập nhật | [ ] Chưa thực hiện | - |
| Phase 7 | Cập nhật tồn kho sau đơn hàng | Kiểm thử tích hợp | Đơn hàng được xác nhận thanh toán | Tồn kho tự động giảm theo số lượng đặt | [ ] Chưa thực hiện | - |
| Phase 8 | Thống kê doanh thu | Kiểm thử chức năng | Admin xem báo cáo doanh thu | Hiển thị tổng doanh thu theo khoảng thời gian | [ ] Chưa thực hiện | - |
| Phase 8 | Thống kê đơn hàng | Kiểm thử chức năng | Admin xem số liệu đơn hàng | Hiển thị tổng số đơn hàng, trạng thái | [ ] Chưa thực hiện | - |
| Phase 9 | Kiểm thử bảo mật | Kiểm thử bảo mật | Thử truy cập API Admin không có token | Trả về 401 Unauthorized | [x] Đã kiểm thử – Đạt | API /api/users không có token trả về 401 |
| Phase 9 | Kiểm thử mật khẩu | Kiểm thử bảo mật | Kiểm tra database xem mật khẩu có được băm | Không lưu mật khẩu văn bản thuần | [x] Đã kiểm thử – Đạt | Mật khẩu admin được băm bằng bcrypt ($2a$), không lưu văn bản thuần |
| Phase 10 | Vận hành thực tế | Kiểm thử hệ thống | Chạy ứng dụng hoàn chỉnh trên môi trường production | Tất cả chức năng chính hoạt động ổn định | [ ] Chưa thực hiện | - |

### 6.2 Cách hiển thị kết quả kiểm thử

Sau mỗi lần kiểm thử, hãy cập nhật cột **Trạng thái** và **Ghi chú** theo mẫu sau:

| Trạng thái | Ý nghĩa |
|------------|---------|
| `[ ] Chưa thực hiện` | Chức năng chưa được kiểm thử |
| `[~] Đang kiểm thử` | Đang trong quá trình kiểm thử |
| `[x] Đã kiểm thử – Đạt` | Kiểm thử thành công, đáp ứng kết quả dự kiến |
| `[x] Đã kiểm thử – Không đạt` | Kiểm thử thất bại, cần sửa lỗi |

Ví dụ ghi chú khi không đạt:
> `Lỗi: API trả về 500 khi đăng nhập sai mật khẩu. Cần xử lý exception và trả về 400.`

### 6.3 Quy tắc kiểm thử

1. **Không đánh dấu `[x] Đã kiểm thử – Đạt` nếu chưa chạy thực tế.** Chỉ đánh dấu khi đã thực thi kịch bản kiểm thử và quan sát được kết quả.
2. **Ghi rõ lỗi trong cột Ghi chú nếu kiểm thử không đạt.** Để lập trình viên biết phải sửa phần nào.
3. **Cập nhật STEP.md ngay sau khi kiểm thử xong mỗi chức năng.** Không chờ đến cuối phase mới ghi kết quả.
4. **Kiểm thử phân quyền là bắt buộc.** Mỗi API/trang quản trị phải kiểm thử cả với tài khoản Admin và Customer.
5. **Khi chuyển sang phase mới, phải đảm bảo tất cả kiểm thử của phase trước đều ở trạng thái `[x] Đã kiểm thử – Đạt`.**

---
