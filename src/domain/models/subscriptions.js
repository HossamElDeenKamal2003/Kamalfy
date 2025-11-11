const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  merchantId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Merchant', 
    required: true 
  },

  plan: { 
    type: String, 
    enum: ['basic', 'pro', 'enterprise'], 
    required: true 
  },

  price: { 
    type: Number, 
    required: true 
  },

  period: { 
    type: String, 
    enum: ['monthly', 'yearly'], 
    default: 'monthly' 
  },

  startDate: { 
    type: Date, 
    default: Date.now 
  },

  endDate: { 
    type: Date 
  },

  paymentStatus: { 
    type: String, 
    enum: ['pending', 'paid', 'failed'], 
    default: 'paid' 
  },

  autoRenew: { 
    type: Boolean, 
    default: true 
  },

  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Subscription', subscriptionSchema);
