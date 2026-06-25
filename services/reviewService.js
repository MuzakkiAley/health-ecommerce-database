const Review = require('../models/Review');

const reviewService = {

  // CREATE review
  async createReview(data) {
    const review = new Review(data);
    await review.save();
    return review;
  },

  // READ reviews by product
  async getReviewsByProduct(productId) {
    return await Review.find({ product: productId })
      .populate('user', 'firstName lastName email')
      .sort({ createdAt: -1 });
  },

  // READ average rating by product
  async getAverageRating(productId) {
    const result = await Review.aggregate([
      { $match: { product: productId } },
      {
        $group: {
          _id: '$product',
          avgRating: { $avg: '$rating' },
          totalReviews: { $sum: 1 }
        }
      }
    ]);
    return result[0] || { avgRating: 0, totalReviews: 0 };
  },

  // UPDATE review
  async updateReview(id, data) {
    const review = await Review.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true }
    );
    if (!review) throw new Error('Review tidak ditemukan.');
    return review;
  },

  // DELETE review
  async deleteReview(id) {
    const review = await Review.findByIdAndDelete(id);
    if (!review) throw new Error('Review tidak ditemukan.');
    return review;
  }
};

module.exports = reviewService;