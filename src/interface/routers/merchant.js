const MerchantController = require('../../application/services/auth/trader/auth.controller');
const express = require('express');
const router = express.Router();
const upload = require('../../../config/multer');

router.post('/signup', upload.single('logo'), MerchantController.signup.bind(MerchantController));
router.post('/login', MerchantController.login.bind(MerchantController));
module.exports = router;
