const Product = require('../models/Product');
const Review = require('../models/Review');

const analyticsService = {

  // Revenue per category
  async getSalesReport() {
    const report = await Product.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$category',
          totalRevenue: { $sum: { $multiply: ['$price', '$stock'] } },
          totalProducts: { $sum: 1 },
          avgPrice: { $avg: '$price' },
          totalStock: { $sum: '$stock' }
        }
      },
      { $sort: { totalRevenue: -1 } },
      {
        $group: {
          _id: null,
          categories: {
            $push: {
              category: '$_id',
              totalRevenue: '$totalRevenue',
              totalProducts: '$totalProducts',
              avgPrice: '$avgPrice',
              totalStock: '$totalStock'
            }
          },
          grandTotal: { $sum: '$totalRevenue' }
        }
      },
      { $unwind: '$categories' },
      {
        $addFields: {
          'categories.percentage': {
            $round: [
              { $multiply: [{ $divide: ['$categories.totalRevenue', '$grandTotal'] }, 100] },
              2
            ]
          },
          grandTotal: '$grandTotal'
        }
      },
      {
        $project: {
          _id: 0,
          category: '$categories.category',
          totalRevenue: '$categories.totalRevenue',
          totalProducts: '$categories.totalProducts',
          avgPrice: { $round: ['$categories.avgPrice', 0] },
          totalStock: '$categories.totalStock',
          percentage: '$categories.percentage',
          grandTotal: '$grandTotal'
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);
    return report;
  },

  // Rata-rata rating per produk
  async getProductRatings() {
    return await Review.aggregate([
      {
        $group: {
          _id: '$product',
          avgRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 }
        }
      },
      { $sort: { avgRating: -1 } },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $project: {
          _id: 0,
          productName: '$product.name',
          category: '$product.category',
          avgRating: { $round: ['$avgRating', 1] },
          totalReviews: 1
        }
      }
    ]);
  },

  async printSalesReport() {
    const report = await this.getSalesReport();
    if (report.length === 0) {
      console.log('⚠️  Tidak ada data untuk ditampilkan.');
      return;
    }
    const grandTotal = report[0]?.grandTotal || 0;
    console.log('\n💰 ===== SALES REPORT PER CATEGORY =====');
    console.log(`${'Kategori'.padEnd(20)} | ${'Revenue'.padEnd(15)} | ${'Produk'.padEnd(6)} | ${'Avg Price'.padEnd(12)} | Persentase`);
    console.log('─'.repeat(75));
    report.forEach(row => {
      const category = row.category.padEnd(20);
      const revenue = `Rp${row.totalRevenue.toLocaleString('id-ID')}`.padEnd(15);
      const products = String(row.totalProducts).padEnd(6);
      const avg = `Rp${row.avgPrice.toLocaleString('id-ID')}`.padEnd(12);
      console.log(`${category} | ${revenue} | ${products} | ${avg} | ${row.percentage}%`);
    });
    console.log('─'.repeat(75));
    console.log(`GRAND TOTAL: Rp${grandTotal.toLocaleString('id-ID')}`);
    console.log('========================================\n');
  }
};

module.exports = analyticsService;