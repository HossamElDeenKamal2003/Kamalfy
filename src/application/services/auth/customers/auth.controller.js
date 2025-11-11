const CustomerService = require('./auth.service');
const response = require('../../../../shared/response');

class CustomerController {
  async signup(req, res) {
    try {
      const {
        subDomain,
        name,
        email,
        phone,
        address,
        city,
        country,
        password
      } = req.body;

      const result = await CustomerService.signup({
        subDomain,
        name,
        email,
        phone,
        address,
        city,
        country,
        password
      });
      
      if (!result.success) {
        return response.badRequest(res, result.message);
      }

      return response.success(res, result.newCustomer, result.message);
    } catch (error) {
      console.log("❌ Signup Error:", error);
      return response.serverError(res, error.message);
    }
  }

   async login(req, res){
     try{
         const customer = await CustomerService.login(req.body);
         if(!customer.success){
             return response.badRequest(res, customer.message)
         }
         return response.success(res, customer);
     }catch(error){
         console.log(error);
         return response.serverError(res, error.message);
     }
   }
}

module.exports = new CustomerController();
