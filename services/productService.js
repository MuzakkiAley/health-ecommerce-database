const Product = require('../models/Product');

const productService = {

  // CREATE
  async createProduct(data) {
    const product = new Product(data);
    await product.save();
    return product;
  },

  // READ ALL dengan filter & pagination
  async getAllProducts(filter = {}, options = {}) {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = -1
    } = options;

    const skip = (page - 1) * limit;
    const sort = { [sortBy]: sortOrder };

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('categories', 'name slug'),
      Product.countDocuments(filter)
    ]);

    return {
      products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  },

  // READ ONE
  async getProductById(id) {
    const product = await Product.findById(id).populate('categories', 'name slug');
    if (!product) throw new Error(`Produk dengan id ${id} tidak ditemukan.`);
    return product;
  },

  // READ by category
  async getProductsByCategory(category) {
    return await Product.find({ category, isActive: true })
      .sort({ price: 1 });
  },

  // SEARCH by text
  async searchProducts(keyword) {
    return await Product.find(
      { $text: { $search: keyword } },
      { score: { $meta: 'textScore' } }
    ).sort({ score: { $meta: 'textScore' } });
  },

  // UPDATE
  async updateProduct(id, data) {
    const product = await Product.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true }
    );
    if (!product) throw new Error(`Produk dengan id ${id} tidak ditemukan.`);
    return product;
  },

  // UPDATE STOCK
  async updateStock(id, quantity) {
    const product = await Product.findById(id);
    if (!product) throw new Error(`Produk tidak ditemukan.`);
    if (product.stock + quantity < 0) throw new Error('Stok tidak cukup.');
    product.stock += quantity;
    await product.save();
    return product;
  },

  // DELETE
  async deleteProduct(id) {
    const product = await Product.findByIdAndDelete(id);
    if (!product) throw new Error(`Produk dengan id ${id} tidak ditemukan.`);
    return product;
  }
};

module.exports = productService;