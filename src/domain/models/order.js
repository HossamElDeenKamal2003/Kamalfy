const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  merchantId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Merchant', 
    required: true 
  },

  customerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Customer', 
    required: true 
  },

  products: [
    {
      productId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Product' 
      },
      quantity: { 
        type: Number, 
        required: true 
      },
      price: { 
        type: Number, 
        required: true 
      },
    }
  ],

  totalPrice: { 
    type: Number, 
    required: true 
  },

  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'failed'], 
    default: 'pending' 
  },

  orderStatus: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], 
    default: 'pending' 
  },

  paymentMethod: { 
    type: String, 
    enum: ['cod', 'card', 'tamara'], 
    default: 'cod' 
  },

  address: { 
    type: String 
  },

  notes: { 
    type: String 
  },

  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Order', orderSchema);
