// models/orderModel.js
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  _id: { type: mongoose.Schema.Types.ObjectId, required: false }, // optional ref to menu
  name: String,
  price: Number,
  quantity: Number
}, { _id: false });

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  phoneNumber: { type: String, required: false },
  items: { type: [itemSchema], default: [] },
  totalAmount: { type: Number, required: true },
  orderTime: { type: Date, default: Date.now },
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed', 'Cancelled'], default: 'Pending' },
  paymentStatus: { type: String, enum: ['Paid', 'Pending', 'Refunded'], default: 'Pending' },
  orderType: { type: String, enum: ['Dine In', 'Take Away'], default: 'Dine In' },
  paymentMethod: { type: String, enum: ['UPI', 'Cash'], default: 'Cash' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
