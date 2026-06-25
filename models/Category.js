const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Nama kategori wajib diisi'],
      unique: true,
      trim: true,
      maxlength: [50, 'Nama kategori maksimal 50 karakter']
    },
    description: {
      type: String,
      required: [true, 'Deskripsi wajib diisi']
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true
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

// Auto-generate slug dari name sebelum disimpan
categorySchema.pre('save', function (next) {
  this.slug = this.name.toLowerCase().replace(/\s+/g, '-');
  next();
});

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;