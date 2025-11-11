const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  merchantId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Merchant', 
    required: true 
  },

  type: { 
    type: String, 
    enum: ['order', 'payment', 'system', 'promotion'], 
    required: true 
  },

  title: { 
    type: String, 
    required: true 
  },

  message: { 
    type: String, 
    required: true 
  },

  read: { 
    type: Boolean, 
    default: false 
  },

  targetId: { 
    type: mongoose.Schema.Types.ObjectId, 
    refPath: 'typeRef', 
  },

  typeRef: { 
    type: String, 
    enum: ['Order', 'Subscription', 'Merchant'], 
  },

  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Notification', notificationSchema);
