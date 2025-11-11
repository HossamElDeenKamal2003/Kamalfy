const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  merchantId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Merchant', 
    required: true 
  },

  name: { 
    type: String, 
    required: true 
  },

  description: { 
    type: String 
  },

  price: { 
    type: Number, 
    required: true 
  },

  discount: { 
    type: Number, 
    default: 0 
  },

  stock: { 
    type: Number, 
    default: 0 
  },

  images: [ 
    { type: String } 
  ],

  category: { 
    type: String 
  },

  status: { 
    type: String, 
    enum: ['active', 'inactive'], 
    default: 'active' 
  },

  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Product', productSchema);
