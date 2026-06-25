/**
 *  FILE INI PERLU DILENGKAPI
 *
 * User Model
 * Schema untuk user/customer
 *
 * Tugas:
 * 1. Buat schema dengan fields yang diminta
 * 2. Tambahkan virtual 'fullName'
 * 3. Tambahkan timestamps
 */

// TODO: Import mongoose

// TODO: Define userSchema
/*
Fields:
- firstName: String, required
- lastName: String, required
- email: String, required, unique, lowercase, trim
- password: String, required, minlength 6
- role: String, enum ['user', 'admin'], default 'user'
*/

// TODO: Tambahkan virtual 'fullName'
// Hint:
// userSchema.virtual('fullName').get(function() {
//   return `${this.firstName} ${this.lastName}`;
// });

// TODO: Opsional - Pre-save middleware untuk hash password
// (Akan dipelajari lebih detail di Modul 4 - Authentication)

// TODO: Export model

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'First name wajib diisi'],
      trim: true,
      minlength: [2, 'First name minimal 2 karakter']
    },
    lastName: {
      type: String,
      required: [true, 'Last name wajib diisi'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email wajib diisi'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Format email tidak valid']
    },
    password: {
      type: String,
      required: [true, 'Password wajib diisi'],
      minlength: [8, 'Password minimal 8 karakter']
    },
    role: {
      type: String,
      enum: ['customer', 'admin'],
      default: 'customer'
    }
  },
  {
    timestamps: true // otomatis tambah createdAt & updatedAt
  }
);

// ===============================
// VIRTUAL: fullName
// ===============================
userSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

// ===============================
// MIDDLEWARE: Hash password sebelum disimpan
// ===============================
userSchema.pre('save', async function (next) {
  // Hanya hash kalau password baru atau diubah
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method untuk cek password saat login
userSchema.methods.comparePassword = async function (inputPassword) {
  return await bcrypt.compare(inputPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;