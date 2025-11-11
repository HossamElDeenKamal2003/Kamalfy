const mongoose = require('mongoose');

const merchantSchema = new mongoose.Schema({  
  name: {
    type: String,
    required: true  
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  storeName: {
    type: String,
    required: true
  },
  subDomain: {
    type: String,
    required: true,
    unique: true
  },
  logo: {
    type: String,
    deafult: ""
  },
  plan: {
    type: String,
    enum: ['basic', 'pro', 'enterprise'],
    default: 'basic'
  },
  planExpireAt: {     
    type: Date
  },
  template: {
    type: String,
    default: "1"
  },
  status: {
    type: String,
    enum: ['active', 'suspended'],
    default: 'active'
  },
  otp: {
    type: String,
    default: ""
  },
  UID: {
    type: String,
    unique: true      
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

const Merchant = mongoose.model('Merchant', merchantSchema);

module.exports = Merchant;
