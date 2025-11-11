const CustomerController = require('../../application/services/auth/customers/auth.controller');
const express = require('express');
const router = express.Router();
router.post('/signup', CustomerController.signup.bind(CustomerController));
router.post('/login', CustomerController.login.bind(CustomerController));
module.exports = router;