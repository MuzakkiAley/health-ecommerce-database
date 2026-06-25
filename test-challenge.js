const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const connectDB = require('./config/database');
const User = require('./models/User');
const Product = require('./models/Product');
const analyticsService = require('./services/analyticsService');

async function runChallenges() {
  await connectDB();

  // ==================================
  // CHALLENGE #4: Virtual & Middleware
  // ==================================
  console.log('\n🧪 CHALLENGE #4: Schema Virtual & Middleware\n');

  // Hapus user test kalau sudah ada
  await User.deleteMany({ email: 'budi@test.com' });

  // Buat user baru
  const user = new User({
    firstName: 'Budi',
    lastName: 'Santoso',
    email: 'budi@test.com',
    password: 'rahasia123',
    role: 'customer'
  });

  await user.save();
  console.log('✅ User berhasil disimpan!');

  // Test virtual fullName
  console.log(`👤 Full Name (virtual): ${user.fullName}`);

  // Test password sudah di-hash
  console.log(`🔒 Password tersimpan (hashed): ${user.password}`);
  console.log(`🔒 Bukan plain text lagi: ${user.password !== 'rahasia123'}`);

  // Test comparePassword
  const isMatch = await user.comparePassword('rahasia123');
  const isWrong = await user.comparePassword('passwordsalah');
  console.log(`✅ Password benar → match: ${isMatch}`);
  console.log(`❌ Password salah → match: ${isWrong}`);

  // Test timestamps
  console.log(`📅 createdAt: ${user.createdAt}`);
  console.log(`📅 updatedAt: ${user.updatedAt}`);

  // ==================================
  // CHALLENGE #5: Aggregation
  // ==================================
  console.log('\n🧪 CHALLENGE #5: Sales Report Aggregation\n');

  // Pastikan ada data produk dulu
  const productCount = await Product.countDocuments();
  console.log(`📦 Total produk di database: ${productCount}`);

  if (productCount === 0) {
    console.log('⚠️  Tidak ada produk, insert sample data dulu...');
    await Product.insertMany([
      { name: 'Vitamin C 1000mg', category: 'Vitamin', price: 85000, stock: 50, description: 'Vitamin C' },
      { name: 'Vitamin D3', category: 'Vitamin', price: 95000, stock: 30, description: 'Vitamin D' },
      { name: 'Omega-3', category: 'Supplement', price: 120000, stock: 25, description: 'Omega 3' },
      { name: 'Zinc', category: 'Supplement', price: 65000, stock: 40, description: 'Zinc' },
      { name: 'Tensimeter', category: 'Medical Equipment', price: 350000, stock: 15, description: 'Alat ukur' }
    ]);
    console.log('✅ Sample produk berhasil diinsert!\n');
  }

  await analyticsService.printSalesReport();

  await mongoose.disconnect();
  console.log('✅ Semua challenge selesai! Database disconnected.');
}

runChallenges().catch(console.error);