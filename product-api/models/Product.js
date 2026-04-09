const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  category: String,
  thumbnail: String,
  description: String,
});

module.exports = mongoose.model('Product', productSchema);