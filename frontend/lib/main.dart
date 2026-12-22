import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:sale_app/providers/auth_provider.dart';
import 'package:sale_app/screens/login_screen.dart';
import 'package:sale_app/screens/home_screen.dart';

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => AuthProvider(),
      child: const SaleApp(),
    ),
  );
}

class SaleApp extends StatelessWidget {
  const SaleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'sale_app',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepOrange),
        useMaterial3: true,
      ),
      initialRoute: '/login',
      routes: {
        '/login': (context) => const LoginScreen(),
        '/home': (context) => const HomeScreen(),
      },
      debugShowCheckedModeBanner: false,
    );
  }
}