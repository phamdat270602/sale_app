import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:sale_app/providers/auth_provider.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthProvider>();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Trang chủ - sale_app'),
        actions: [
          Consumer<AuthProvider>(
            builder: (context, auth, child) {
              return IconButton(
                icon: const Icon(Icons.logout),
                onPressed: () async {
                  await auth.logout();
                  if (context.mounted) {
                    Navigator.pushReplacementNamed(context, '/login');
                  }
                },
              );
            },
          ),
        ],
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.store, size: 100, color: Colors.deepOrange),
            const SizedBox(height: 24),
            Text(
              'Chào mừng, ${auth.user?['username'] ?? 'người dùng'}',
              style: Theme.of(context).textTheme.headlineMedium,
            ),
            const SizedBox(height: 8),
            Text(
              'Vai trò: ${auth.user?['role'] ?? 'customer'}',
              style: Theme.of(context).textTheme.titleMedium,
            ),
            const SizedBox(height: 32),
            if (auth.isAdmin) ...[
              const Text(
                'Chức năng Quản trị',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 16),
              _buildAdminButton(context, Icons.add_circle, 'Thêm sản phẩm'),
              const SizedBox(height: 12),
              _buildAdminButton(context, Icons.edit, 'Sửa sản phẩm'),
              const SizedBox(height: 12),
              _buildAdminButton(context, Icons.delete, 'Xóa sản phẩm'),
              const SizedBox(height: 12),
              _buildAdminButton(context, Icons.inventory, 'Quản lý kho'),
              const SizedBox(height: 12),
              _buildAdminButton(context, Icons.receipt_long, 'Quản lý đơn hàng'),
              const SizedBox(height: 12),
              _buildAdminButton(context, Icons.bar_chart, 'Thống kê doanh thu'),
            ] else ...[
              const Text(
                'Chức năng Khách hàng',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 16),
              _buildCustomerButton(context, Icons.shopping_basket, 'Xem sản phẩm'),
              const SizedBox(height: 12),
              _buildCustomerButton(context, Icons.info, 'Chi tiết sản phẩm'),
              const SizedBox(height: 12),
              _buildCustomerButton(context, Icons.attach_money, 'Xem giá sản phẩm'),
            ],
            const SizedBox(height: 32),
            const Text(
              'Không có QR code - Không quản lý mã số thuế (TIN)',
              style: TextStyle(fontSize: 12, color: Colors.grey),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAdminButton(BuildContext context, IconData icon, String label) {
    return SizedBox(
      width: 260,
      height: 48,
      child: ElevatedButton.icon(
        onPressed: () {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('Chức năng $label sẽ được triển khai ở Phase 4+')),
          );
        },
        icon: Icon(icon),
        label: Text(label),
      ),
    );
  }

  Widget _buildCustomerButton(BuildContext context, IconData icon, String label) {
    return SizedBox(
      width: 260,
      height: 48,
      child: OutlinedButton.icon(
        onPressed: () {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text('Chức năng $label sẽ được triển khai ở Phase 6+')),
          );
        },
        icon: Icon(icon),
        label: Text(label),
      ),
    );
  }
}