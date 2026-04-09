const Product = require('../models/Product');

// ✅ GET PRODUCTS (pagination, search, filter, sort)
const getProducts = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search, 
      category, 
      sort 
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);

    let query = {};

    // 🔍 Search
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    // 🧩 Filter
    if (category) {
      query.category = category;
    }

    // 🔃 Sort
    let sortOption = {};
    if (sort === 'price_asc') sortOption.price = 1;
    if (sort === 'price_desc') sortOption.price = -1;

    // 📊 Total count
    const total = await Product.countDocuments(query);

    // 📦 Products
    const products = await Product.find(query)
      .sort(sortOption)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    res.json({
      products,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET SINGLE PRODUCT
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ CREATE PRODUCT
const createProduct = async (req, res) => {
  try {
    const product = await Product.create({
      title: req.body.title,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,
      thumbnail: req.file ? req.file.filename : ""
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct
};