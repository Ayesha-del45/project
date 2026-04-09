const express = require('express');
const router = express.Router();

const upload = require('../config/multer'); // ✅ ADD THIS

const {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct
} = require('../controllers/productController');

// Main API
router.get('/', getProducts);

// Bonus APIs
router.get('/:id', getProductById);

// ✅ FIX: add multer middleware here
router.post('/', upload.single('thumbnail'), createProduct);

router.delete('/:id', deleteProduct);

module.exports = router;