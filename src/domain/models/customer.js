const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  merchantId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Merchant', 
  },

  name: { 
    type: String, 
    required: true 
  },

  email: { 
    type: String 
  },

  phone: { 
    type: String 
  },

  address: { 
    type: String 
  },

  city: { 
    type: String 
  },

  country: { 
    type: String 
  },

  password: {
    type: String,
  },

  otp: {
    type: String,
    default: ""
  },

  verify: {
    type: Boolean,
    default: false
  },

  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Customer', customerSchema);
