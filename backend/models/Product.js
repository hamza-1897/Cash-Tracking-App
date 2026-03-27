const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Portland Cement', 'Ordinary Cement', 'White Cement', 'Pozzolanic Cement'],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    default: 0,
  },
  unit: {
    type: String,
    enum: ['50kg', '25kg', 'ton'],
    default: '50kg',
  },
  image: {
    type: String,
    default: null,
  },
  features: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Product', productSchema);
