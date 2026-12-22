# Thiết kế Xác thực & Phân quyền (Phase 3)

> **Trạng thái:** Thiết kế mục tiêu (dự kiến), chưa triển khai mã nguồn thực tế vì chưa chọn stack công nghệ.

## 1. Mô tả tổng thể

Module xác thực và phân quyền xử lý:
- Đăng ký tài khoản (Admin và Customer)
- Đăng nhập, xuất phiên làm việc
- Mã hóa mật khẩu (bcrypt/Argon2)
- Phân quyền RBAC (Role-Based Access Control) với hai vai trò: `admin`, `customer`
- Bảo vệ API quản trị (chỉ Admin được gọi)

## 2. Bảng dữ liệu liên quan

Sử dụng bảng `users` đã thiết kế trong `database/schema.sql`:

| Trường | Kiểu | Mô tả |
|--------|------|-------|
| id | SERIAL | Khóa chính |
| username | VARCHAR(50) UNIQUE | Tên đăng nhập |
| email | VARCHAR(100) UNIQUE | Email |
| password_hash | VARCHAR(255) | Mật khẩu đã băm |
| role | VARCHAR(20) | `admin` hoặc `customer` |
| created_at | TIMESTAMP | Thời gian tạo |
| updated_at | TIMESTAMP | Thời gian cập nhật |

## 3. API Endpoints (thiết kế mục tiêu)

| Method | Endpoint | Mô tả | Quyền truy cập |
|--------|----------|-------|----------------|
| POST | `/api/auth/register` | Đăng ký tài khoản mới | Public |
| POST | `/api/auth/login` | Đăng nhập, trả về token | Public |
| POST | `/api/auth/logout` | Đăng xuất | Authenticated |
| GET | `/api/auth/me` | Xem thông tin tài khoản hiện tại | Authenticated |
| GET | `/api/users` | Danh sách tất cả người dùng | Admin only |
| GET | `/api/users/:id` | Xem chi tiết người dùng | Admin only |
| PUT | `/api/users/:id/role` | Thay đổi vai trò người dùng | Admin only |
| DELETE | `/api/users/:id` | Xóa người dùng | Admin only |

## 4. Luồng xử lý đăng nhập

```
1. Client gửi POST /api/auth/login với {username, password}
2. Server tra cứu user theo username trong bảng users
3. Nếu không tìm thấy user → trả về 401 Unauthorized
4. So sánh password nhập với password_hash (bcrypt compare)
5. Nếu không khớp → trả về 401 Unauthorized
6. Tạo JWT token chứa {userId, username, role}
7. Trả về 200 OK với {token, user: {id, username, role}}
```

## 5. Middleware phân quyền (RBAC)

### Middleware `authenticateToken`
- Kiểm tra header `Authorization: Bearer <token>`
- Verify JWT token
- Nếu không có token hoặc token không hợp lệ → trả về 401 Unauthorized
- Gán `req.user = {id, username, role}` vào request

### Middleware `requireAdmin`
- Sau `authenticateToken`, kiểm tra `req.user.role === 'admin'`
- Nếu role khác `admin` → trả về 403 Forbidden

### Middleware `requireCustomer` (tùy chọn)
- Sau `authenticateToken`, kiểm tra `req.user.role === 'customer'`
- Nếu role khác `customer` → trả về 403 Forbidden

## 6. Bảo mật

| Khía cạnh | Triển khai mục tiêu |
|-----------|-------------------|
| Băm mật khẩu | Sử dụng bcrypt với salt rounds >= 10 |
| Lưu trữ token | JWT, thời gian hết hạn 24 giờ (JWT_EXPIRES_IN) |
| Không lưu password thuần | Chỉ lưu password_hash vào database |
| Bảo vệ route | Tất cả route quản trị bắt buộc có middleware `requireAdmin` |
| Input validation | Kiểm tra định dạng email, độ dài mật khẩu (tối thiểu 6 ký tự) |

## 7. Tiêu chí chấp nhận (Acceptance Criteria)

- [ ] Tài khoản mới có thể đăng ký với role `customer` mặc định
- [ ] Đăng nhập thành công trả về JWT token hợp lệ
- [ ] Đăng nhập sai mật khẩu trả về 401 Unauthorized
- [ ] Admin có thể truy cập `/api/users` (200 OK)
- [ ] Customer truy cập `/api/users` bị từ chối (403 Forbidden)
- [ ] Mật khẩu trong database không phải văn bản thuần (đã băm)
- [ ] Token hết hạn sau 24 giờ không thể sử dụng

## 8. Vấn đề chặn (Blockers)

- Chưa chọn stack công nghệ (Node.js/Express, Python/FastAPI, Java/Spring Boot...)
- Chưa chọn thư viện JWT và bcrypt tương ứng
- Chưa kết nối database thực để chạy migration `schema.sql`

---