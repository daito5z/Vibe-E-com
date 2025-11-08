const mongoose = require('mongoose');

const ReceiptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      title: String,
      price: Number,
      qty: Number,
      subtotal: Number
    }
  ],
  total: { type: Number, required: true },
  name: { type: String },
  email: { type: String },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Receipt', ReceiptSchema);

