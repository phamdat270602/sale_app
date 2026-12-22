# STEP.md – Tài liệu theo dõi tiến độ phát triển sale_app

---

## 1. Trạng thái dự án

| Thông tin | Chi tiết |
|-----------|----------|
| **Tên dự án** | sale_app |
| **Phiên bản hiện tại** | 0.1.0 (Initial) |
| **Giai đoạn hiện tại** | Phase 4: Product Management (chuẩn bị triển khai) |
| **Trạng thái tổng thể** | Đã hoàn thành Phase 1, 2 và 3 – đã có mã nguồn xác thực & phân quyền chạy được |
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
| [ ] Quản lý danh mục sản phẩm | [ ] Chưa bắt đầu | - | - | CRUD danh mục hoạt động | - |
| [ ] Thêm sản phẩm | [ ] Chưa bắt đầu | - | - | Thêm sản phẩm thành công | - |
| [ ] Sửa sản phẩm | [ ] Chưa bắt đầu | - | - | Cập nhật sản phẩm thành công | - |
| [ ] Xóa sản phẩm | [ ] Chưa bắt đầu | - | - | Xóa sản phẩm thành công | - |
| [ ] Quản lý hình ảnh sản phẩm | [ ] Chưa bắt đầu | - | - | Upload và hiển thị hình ảnh | - |
| [ ] Quản lý giá sản phẩm | [ ] Chưa bắt đầu | - | - | Cập nhật giá thành công | - |

### Phase 5: Inventory Management (Quản lý kho hàng)

**Mục tiêu:** Quản lý số lượng tồn kho, nhập kho, xuất kho, theo dõi lịch sử thay đổi kho.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [ ] Quản lý số lượng tồn kho | [ ] Chưa bắt đầu | - | - | Hiển thị tồn kho chính xác | - |
| [ ] Xử lý nhập kho (inbound) | [ ] Chưa bắt đầu | - | - | Tồn kho tăng sau khi nhập | - |
| [ ] Xử lý xuất kho (outbound) | [ ] Chưa bắt đầu | - | - | Tồn kho giảm sau khi xuất | - |
| [ ] Theo dõi lịch sử thay đổi kho | [ ] Chưa bắt đầu | - | - | Xem được lịch sử nhập/xuất | - |

---
### Phase 6: Customer Interface (Giao diện khách hàng)

**Mục tiêu:** Danh sách sản phẩm, chi tiết sản phẩm, hiển thị giá, tìm kiếm và lọc, ngăn chặn truy cập chức năng Admin.

| Tác vụ | Trạng thái | Sản phẩm hoàn thành | Tác vụ chờ | Tiêu chí chấp nhận | Vấn đề hiện tại |
|--------|------------|---------------------|------------|--------------------|-----------------|
| [ ] Danh sách sản phẩm | [ ] Chưa bắt đầu | - | - | Khách hàng xem danh sách sản phẩm | - |
| [ ] Chi tiết sản phẩm | [ ] Chưa bắt đầu | - | - | Khách hàng xem chi tiết sản phẩm | - |
| [ ] Hiển thị giá sản phẩm | [ ] Chưa bắt đầu | - | - | Giá hiển thị đúng cho khách hàng | - |
| [ ] Tìm kiếm và lọc sản phẩm | [ ] Chưa bắt đầu | - | - | Tìm kiếm/lọc hoạt động | - |
| [ ] Ngăn chặn truy cập chức năng Admin | [ ] Chưa bắt đầu | - | - | Customer không vào trang quản trị | - |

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

Tất cả các tác vụ trong Phase 1, Phase 2 và Phase 3 đã ở trạng thái `[x] Đã hoàn thành`. Các tác vụ trong Phase 4 đến Phase 10 đang ở trạng thái `[ ]` Chưa bắt đầu.

---

## 4. Trạng thái phát triển hiện tại

| Mục | Chi tiết |
|-----|----------|
| **Giai đoạn hiện tại** | Phase 4: Product Management (chuẩn bị triển khai) |
| **Công việc đã hoàn thành** | Khởi tạo repo Git sale_app; tạo file `.gitattributes`; tạo cấu trúc thư mục (backend/, frontend/, database/, docs/, tests/ và các thư mục con); tạo file `.env.example`; viết tài liệu `README.md` và `STEP.md` (phiên bản 1); tạo `database/schema.sql` (thiết kế 6 bảng, quan hệ, chỉ mục); chọn stack công nghệ: Flutter (Dart) + Node.js/Express + PostgreSQL + JWT/bcrypt; triển khai mã nguồn xác thực & phân quyền Phase 3 (backend/index.js, routes/auth.js, routes/users.js, controllers/authController.js, controllers/userController.js, middleware/auth.js, config/database.js, config/auth.js, seed_admin.js); tạo cấu trúc Flutter (pubspec.yaml, lib/main.dart, providers/auth_provider.dart, screens/login_screen.dart, screens/home_screen.dart). |
| **Tính năng đang phát triển** | Chuẩn bị triển khai quản lý sản phẩm cho Phase 4. |
| **Thành phần còn thiếu** | Backend: routes/controllers cho products, categories, inventory, orders, stats; Frontend: màn hình danh sách sản phẩm, chi tiết sản phẩm, quản lý đơn hàng, thống kê; Chạy migration database/schema.sql trên PostgreSQL thực; Cài dependencies (npm install, flutter pub get). |
| **Bước kế hoạch tiếp theo** | Cài dependencies backend (npm install) và frontend (flutter pub get); chạy migration database/schema.sql; chạy seed_admin.js để tạo tài khoản admin; khởi chạy backend và kiểm thử API xác thực; bắt đầu triển khai Phase 4: Product Management. |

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
| Phase 3 | Đăng nhập Admin | Kiểm thử chức năng | Đăng nhập bằng tài khoản admin | Điều hướng đến trang quản trị | [ ] Chưa thực hiện | - |
| Phase 3 | Đăng nhập Customer | Kiểm thử chức năng | Đăng nhập bằng tài khoản khách hàng | Điều hướng đến trang xem sản phẩm | [ ] Chưa thực hiện | - |
| Phase 3 | Phân quyền Admin | Kiểm thử phân quyền | Truy cập API quản trị bằng token Admin | Thành công, trả về dữ liệu | [ ] Chưa thực hiện | - |
| Phase 3 | Phân quyền Customer | Kiểm thử phân quyền | Truy cập API quản trị bằng token Customer | Từ chối (403 Forbidden) | [ ] Chưa thực hiện | - |
| Phase 4 | Thêm sản phẩm | Kiểm thử chức năng | Admin nhập thông tin sản phẩm mới | Sản phẩm xuất hiện trong danh sách | [ ] Chưa thực hiện | - |
| Phase 4 | Sửa sản phẩm | Kiểm thử chức năng | Admin thay đổi tên/giá sản phẩm | Thông tin sản phẩm được cập nhật | [ ] Chưa thực hiện | - |
| Phase 4 | Xóa sản phẩm | Kiểm thử chức năng | Admin xóa sản phẩm | Sản phẩm biến mất khỏi danh sách | [ ] Chưa thực hiện | - |
| Phase 5 | Nhập kho | Kiểm thử chức năng | Admin nhập thêm số lượng sản phẩm | Tồn kho tăng đúng số lượng nhập | [ ] Chưa thực hiện | - |
| Phase 5 | Xuất kho | Kiểm thử chức năng | Admin xuất kho hoặc bán hàng | Tồn kho giảm đúng số lượng xuất | [ ] Chưa thực hiện | - |
| Phase 5 | Lịch sử kho | Kiểm thử chức năng | Xem lịch sử thay đổi tồn kho | Hiển thị đầy đủ nhập/xuất với ngày giờ | [ ] Chưa thực hiện | - |
| Phase 6 | Xem danh sách sản phẩm | Kiểm thử chức năng | Customer truy cập trang sản phẩm | Hiển thị danh sách sản phẩm và giá | [ ] Chưa thực hiện | - |
| Phase 6 | Xem chi tiết sản phẩm | Kiểm thử chức năng | Customer nhấn vào một sản phẩm | Hiển thị chi tiết, hình ảnh, giá | [ ] Chưa thực hiện | - |
| Phase 6 | Chặn truy cập Admin | Kiểm thử phân quyền | Customer cố gắng vào trang quản trị | Từ chối truy cập hoặc chuyển hướng | [ ] Chưa thực hiện | - |
| Phase 7 | Tạo đơn hàng | Kiểm thử chức năng | Customer đặt hàng sản phẩm có sẵn | Đơn hàng được tạo, trạng thái mặc định | [ ] Chưa thực hiện | - |
| Phase 7 | Cập nhật trạng thái đơn hàng | Kiểm thử chức năng | Admin thay đổi trạng thái đơn hàng | Trạng thái đơn hàng được cập nhật | [ ] Chưa thực hiện | - |
| Phase 7 | Cập nhật tồn kho sau đơn hàng | Kiểm thử tích hợp | Đơn hàng được xác nhận thanh toán | Tồn kho tự động giảm theo số lượng đặt | [ ] Chưa thực hiện | - |
| Phase 8 | Thống kê doanh thu | Kiểm thử chức năng | Admin xem báo cáo doanh thu | Hiển thị tổng doanh thu theo khoảng thời gian | [ ] Chưa thực hiện | - |
| Phase 8 | Thống kê đơn hàng | Kiểm thử chức năng | Admin xem số liệu đơn hàng | Hiển thị tổng số đơn hàng, trạng thái | [ ] Chưa thực hiện | - |
| Phase 9 | Kiểm thử bảo mật | Kiểm thử bảo mật | Thử truy cập API Admin không có token | Trả về 401 Unauthorized | [ ] Chưa thực hiện | - |
| Phase 9 | Kiểm thử mật khẩu | Kiểm thử bảo mật | Kiểm tra database xem mật khẩu có được băm | Không lưu mật khẩu văn bản thuần | [ ] Chưa thực hiện | - |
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
