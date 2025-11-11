const Customer = require('../../../../domain/models/customer');
const Merchant = require('../../../../domain/models/merchant');

class CustomerRepository {
  async create(data) {
    return Customer.create(data);
  }

  async findMerchant(subDomain){
    return Merchant.findOne({ subDomain });
  }

    async findByEmail(email, subDomain) {
    const user = await Merchant.findOne({ subDomain });
    if (!user) return null;

    return Customer.findOne({ email, merchantId: user._id });
    }


  async findById(id) {
    return Customer.findById(id);
  }

  async findByPhoneNumber(phoneNumber){
   const user = await Merchant.findOne({ subDomain });
    if (!user) return null;

    return Customer.findOne({ phoneNumber, merchantId: user._id });
  }

   async findOneAndUpdateOtp(email, phoneNumber, otp) {
    let updatedCustomer;
    if (email) {
        updatedCustomer = await Customer.findOneAndUpdate(
        { email },
        { otp },
        { new: true }
        );
        console.log("customer in repo:", updatedCustomer);
    } else if (phoneNumber) {
        updatedCustomer = await Customer.findOneAndUpdate(
        { phoneNumber },
        { otp },
        { new: true }
        );
    }
    return updatedCustomer;
    }


  async update(id, updateData) {
    return Customer.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id) {
    return Customer.findByIdAndDelete(id);
  }
}

module.exports = new CustomerRepository();
