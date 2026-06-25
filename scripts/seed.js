require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');
const Product = require('../models/Product');
const User = require('../models/User');
const Category = require('../models/Category');
const Review = require('../models/Review');

const seedData = async () => {
  await connectDB();

  // Hapus data lama
  await Promise.all([
    Product.deleteMany({}),
    User.deleteMany({}),
    Category.deleteMany({}),
    Review.deleteMany({})
  ]);
  console.log('\nExisting data removed');

  // Seed Categories
const categoryData = [
    { name: 'Vitamin', description: 'Suplemen vitamin untuk kesehatan tubuh', slug: 'vitamin' },
    { name: 'Supplement', description: 'Suplemen nutrisi tambahan', slug: 'supplement' },
    { name: 'Medical Equipment', description: 'Peralatan medis rumahan', slug: 'medical-equipment' },
    { name: 'Medicine', description: 'Obat-obatan umum', slug: 'medicine' }
  ];
  const categories = await Category.insertMany(categoryData);
  console.log(`${categories.length} categories inserted`);

  // Seed Products
  const products = await Product.insertMany([
    {
      name: 'Vitamin C 1000mg',
      description: 'Meningkatkan daya tahan tubuh dan antioksidan',
      category: 'Vitamin',
      categories: [categories[0]._id],
      price: 85000,
      stock: 50,
      manufacturer: 'Blackmores'
    },
    {
      name: 'Vitamin D3 5000IU',
      description: 'Menjaga kesehatan tulang dan sistem imun',
      category: 'Vitamin',
      categories: [categories[0]._id],
      price: 95000,
      stock: 30,
      manufacturer: 'Now Foods'
    },
    {
      name: 'Vitamin B Complex',
      description: 'Kompleks vitamin B untuk energi dan metabolisme',
      category: 'Vitamin',
      categories: [categories[0]._id],
      price: 75000,
      stock: 45,
      manufacturer: 'Natures Plus'
    },
    {
      name: 'Omega-3 Fish Oil',
      description: 'Menjaga kesehatan jantung dan fungsi otak',
      category: 'Supplement',
      categories: [categories[1]._id],
      price: 120000,
      stock: 25,
      manufacturer: 'Nature Made'
    },
    {
      name: 'Zinc + Vitamin C',
      description: 'Kombinasi zinc dan vitamin C untuk imunitas optimal',
      category: 'Supplement',
      categories: [categories[1]._id],
      price: 65000,
      stock: 40,
      manufacturer: 'Hemaviton'
    },
    {
      name: 'Collagen Peptide',
      description: 'Kolagen untuk kesehatan kulit dan sendi',
      category: 'Supplement',
      categories: [categories[1]._id],
      price: 250000,
      stock: 20,
      manufacturer: 'Vital Proteins'
    },
    {
      name: 'Tensimeter Digital',
      description: 'Alat ukur tekanan darah digital otomatis',
      category: 'Medical Equipment',
      categories: [categories[2]._id],
      price: 350000,
      stock: 15,
      manufacturer: 'OMRON'
    },
    {
      name: 'Pulse Oximeter',
      description: 'Alat ukur kadar oksigen dalam darah',
      category: 'Medical Equipment',
      categories: [categories[2]._id],
      price: 180000,
      stock: 20,
      manufacturer: 'Beurer'
    },
    {
      name: 'Paracetamol 500mg',
      description: 'Obat penurun demam dan pereda nyeri',
      category: 'Medicine',
      categories: [categories[3]._id],
      price: 15000,
      stock: 200,
      manufacturer: 'Kimia Farma'
    },
    {
      name: 'Antasida Tablet',
      description: 'Obat maag untuk menetralkan asam lambung',
      category: 'Medicine',
      categories: [categories[3]._id],
      price: 25000,
      stock: 150,
      manufacturer: 'Kalbe Farma'
    }
  ]);
  console.log(`${products.length} products inserted successfully`);

  // Seed Users
  const users = await User.insertMany([
    { firstName: 'Budi', lastName: 'Santoso', email: 'budi@email.com', password: 'password123', role: 'customer' },
    { firstName: 'Siti', lastName: 'Rahayu', email: 'siti@email.com', password: 'password123', role: 'customer' },
    { firstName: 'Admin', lastName: 'Toko', email: 'admin@health.com', password: 'admin12345', role: 'admin' }
  ]);
  console.log(`${users.length} users inserted`);

  // Seed Reviews
  await Review.insertMany([
    { product: products[0]._id, user: users[0]._id, rating: 5, comment: 'Produk bagus, terasa manfaatnya!' },
    { product: products[0]._id, user: users[1]._id, rating: 4, comment: 'Kualitas baik, harga terjangkau.' },
    { product: products[3]._id, user: users[0]._id, rating: 5, comment: 'Omega-3 terbaik yang pernah saya coba.' },
    { product: products[6]._id, user: users[1]._id, rating: 4, comment: 'Tensimeter akurat dan mudah digunakan.' }
  ]);
  console.log(`4 reviews inserted`);

  console.log('\nDatabase seeding completed!');
  await mongoose.disconnect();
};

seedData().catch(console.error);