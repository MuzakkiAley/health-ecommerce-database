require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/database');
const productService = require('./services/productService');
const reviewService = require('./services/reviewService');
const analyticsService = require('./services/analyticsService');
require('./models/Category');

async function main() {
  await connectDB();

  console.log('\n🚀 ===== HEALTH PRODUCTS DATABASE SYSTEM =====\n');

  // ================================
  // 1. CRUD PRODUCTS
  // ================================
  console.log('📦 1. PRODUCT CRUD\n');

  // CREATE
  const newProduct = await productService.createProduct({
    name: 'Madu Manuka UMF 10+',
    description: 'Madu alami dari Selandia Baru dengan kandungan antibakteri tinggi',
    category: 'Supplement',
    price: 450000,
    stock: 10,
    manufacturer: 'Comvita'
  });
  console.log(`✅ CREATE: ${newProduct.name} berhasil ditambahkan (id: ${newProduct._id})`);

  // READ ALL
  const { products, pagination } = await productService.getAllProducts({}, { limit: 5 });
  console.log(`✅ READ ALL: ${pagination.total} produk total, menampilkan ${products.length}`);

  // READ by Category
  const vitamins = await productService.getProductsByCategory('Vitamin');
  console.log(`✅ READ by Category "Vitamin": ${vitamins.length} produk`);

  // SEARCH
  const searchResult = await productService.searchProducts('vitamin');
  console.log(`✅ SEARCH "vitamin": ${searchResult.length} hasil ditemukan`);

  // UPDATE
  const updated = await productService.updateProduct(newProduct._id, { price: 425000, stock: 12 });
  console.log(`✅ UPDATE: Harga ${newProduct.name} → Rp${updated.price.toLocaleString('id-ID')}`);

  // UPDATE STOCK
  await productService.updateStock(newProduct._id, -2);
  const afterStock = await productService.getProductById(newProduct._id);
  console.log(`✅ UPDATE STOCK: Stok sekarang → ${afterStock.stock}`);

  // ================================
  // 2. REVIEWS
  // ================================
  console.log('\n⭐ 2. REVIEW CRUD\n');

  const allProducts = await productService.getAllProducts({}, { limit: 1 });
  const firstProduct = allProducts.products[0];

  const User = require('./models/User');
  const firstUser = await User.findOne();

  if (firstProduct && firstUser) {
    try {
      const review = await reviewService.createReview({
        product: firstProduct._id,
        user: firstUser._id,
        rating: 5,
        comment: 'Produk luar biasa! Sangat direkomendasikan.'
      });
      console.log(`✅ CREATE Review: Rating ${review.rating} untuk "${firstProduct.name}"`);
    } catch (e) {
      console.log(`ℹ️  Review sudah ada untuk produk ini (unique constraint).`);
    }

    const reviews = await reviewService.getReviewsByProduct(firstProduct._id);
    console.log(`✅ READ Reviews: ${reviews.length} review untuk "${firstProduct.name}"`);

    const avgRating = await reviewService.getAverageRating(firstProduct._id);
    console.log(`✅ AVG Rating: ${avgRating.avgRating?.toFixed(1) || 0} dari ${avgRating.totalReviews} review`);
  }

  // ================================
  // 3. ANALYTICS
  // ================================
  console.log('\n📊 3. ANALYTICS\n');
  await analyticsService.printSalesReport();

  // ================================
  // 4. DELETE
  // ================================
  console.log('🗑️  4. DELETE\n');
  await productService.deleteProduct(newProduct._id);
  console.log(`✅ DELETE: "${newProduct.name}" berhasil dihapus`);

  console.log('\n✅ ===== SEMUA SISTEM BERJALAN DENGAN BAIK! =====\n');
  await mongoose.disconnect();
}

main().catch(console.error);