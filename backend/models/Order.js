const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items:    [{
    productId: Number,
    name:      String,
    image:     String,
    price:     Number,
    quantity:  Number,
  }],
  total:       { type: Number, required: true },
  shipping:    {
    name:       String,
    address:    String,
    city:       String,
    postalCode: String,
    governorate:String,
  },
  paymentMethod: { type: String, default: 'cash' },
  status:        { type: String, enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
