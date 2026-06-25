const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'Produk wajib diisi']
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User wajib diisi']
    },
    rating: {
      type: Number,
      required: [true, 'Rating wajib diisi'],
      min: [1, 'Rating minimal 1'],
      max: [5, 'Rating maksimal 5']
    },
    comment: {
      type: String,
      required: [true, 'Komentar wajib diisi'],
      trim: true,
      maxlength: [500, 'Komentar maksimal 500 karakter']
    },
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Index untuk query review by product
reviewSchema.index({ product: 1, createdAt: -1 });

// Satu user hanya bisa review satu produk sekali
reviewSchema.index({ product: 1, user: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;