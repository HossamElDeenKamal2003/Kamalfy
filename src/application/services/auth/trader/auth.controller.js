const merchantService = require('./auth.service');
const response = require('../../../../shared/response');

class MerchantController {
  async signup(req, res) {
    try {
        const { name, email, phoneNumber, password, storeName, plan, status, subDomain } = req.body;
        const logoFile = req.file; // Multer يحفظ الملف هنا

        const result = await merchantService.signup({
        name,
        email,
        phoneNumber,
        password,
        storeName,
        plan,
        status,
        subDomain,
        logoFile, // إرسال الملف إلى الخدمة
        });

        return response.success(res, { merchant: result.merchant }, "Signup successful");
    } catch (error) {
        console.log(error)
        return response.badRequest(res, error.message);
    }
    }

  async login(req, res){
    try{
        const merchant = await merchantService.login(req.body);
        if(!merchant.success){
            return response.badRequest(res, merchant.message)
        }
        return response.success(res, merchant);
    }catch(error){
        console.log(error);
        return response.serverError(res, error.message);
    }
  }


}

module.exports = new MerchantController();
  