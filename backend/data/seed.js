const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
  await Product.deleteMany();

  await Product.insertMany([
    {
      title: 'iPhone',
      price: 999,
      category: 'smartphones',
      thumbnail: 'iphone.jpg',
      description: 'Apple smartphone'
    },
    {
      title: 'Samsung',
      price: 800,
      category: 'smartphones',
      thumbnail: 'samsung.jpg',
      description: 'Samsung phone'
    },
    {
      title: 'Laptop',
      price: 1200,
      category: 'electronics',
      thumbnail: 'laptop.jpg',
      description: 'Powerful laptop'
    },
    {
      title: 'Tablet',
      price: 600,
      category: 'electronics',
      thumbnail: 'tablet.jpg',
      description: 'Portable tablet'
    },
    {
      title: 'Headphones',
      price: 100,
      category: 'accessories',
      thumbnail: 'headphones.jpg',
      description: 'Wireless headphones'
    }
  ]);

  console.log('Seed data added');
  process.exit();
};

seed();