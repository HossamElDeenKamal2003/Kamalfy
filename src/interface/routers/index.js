const merchantAuth = require('./merchant');
const customerAuth = require('./customer');
const express = require("express");
const router = express.Router();

router.use('/merchant-auth', merchantAuth);
router.use('/customer-auth', customerAuth);
module.exports = router;
