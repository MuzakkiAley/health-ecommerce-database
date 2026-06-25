const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nama produk wajib diisi'],
      trim: true,
      maxlength: [100, 'Nama produk maksimal 100 karakter']
    },
    description: {
      type: String,
      required: [true, 'Deskripsi wajib diisi']
    },
    category: {
      type: String,
      required: [true, 'Kategori wajib diisi'],
      enum: ['Vitamin', 'Supplement', 'Medical Equipment', 'Medicine', 'Other']
    },
    // Relasi many-to-many ke Category
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
      }
    ],
    price: {
      type: Number,
      required: [true, 'Harga wajib diisi'],
      min: [0, 'Harga tidak boleh negatif']
    },
    stock: {
      type: Number,
      required: [true, 'Stok wajib diisi'],
      min: [0, 'Stok tidak boleh negatif'],
      default: 0
    },
    manufacturer: {
      type: String,
      required: [true, 'Manufacturer wajib diisi']
    },
    imageUrl: {
      type: String,
      default: '/images/default-product.jpg'
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Text index untuk search
productSchema.index({ name: 'text', description: 'text' });

// Compound index untuk filter category & price
productSchema.index({ category: 1, price: 1 });

// Index untuk sorting
productSchema.index({ createdAt: -1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;