const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  merchantId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Merchant', 
    required: true 
  },

  period: { 
    type: String, 
    enum: ['monthly', 'yearly'], 
    required: true 
  },

  totalOrders: { 
    type: Number, 
    default: 0 
  },

  totalRevenue: { 
    type: Number, 
    default: 0 
  },

  totalProductsSold: { 
    type: Number, 
    default: 0 
  },

  bestSellingProducts: [
    {
      productId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Product' 
      },
      quantitySold: { 
        type: Number, 
        default: 0 
      }
    }
  ],

  averageOrderValue: { 
    type: Number, 
    default: 0 
  },

  topCustomers: [
    {
      customerId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Customer' 
      },
      totalSpent: { 
        type: Number, 
        default: 0 
      }
    }
  ],

  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Report', reportSchema);
