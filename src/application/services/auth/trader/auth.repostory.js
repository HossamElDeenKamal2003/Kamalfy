const Merchant = require('../../../../domain/models/merchant');

class MerchantRepository {
  async create(data) {
    return Merchant.create(data);
  }

  async findByEmail(email) {
    return Merchant.findOne({ email });
  }

  async findById(id) {
    return Merchant.findById(id);
  }

  async findByPhoneNumber(phoneNumber){
    return Merchant.findOne({ phoneNumber });
  }

   async findOneAndUpdateOtp(email, phoneNumber, otp) {
    let merchant;
    if (email) {
      merchant = await Merchant.findOneAndUpdate(
        { email },
        { otp },
        { new: true }
      );
    } else if (phoneNumber) {
      merchant = await Merchant.findOneAndUpdate(
        { phoneNumber },
        { otp },
        { new: true }
      );
    }
    return merchant;
  }

  async update(id, updateData) {
    return Merchant.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id) {
    return Merchant.findByIdAndDelete(id);
  }
}

module.exports = new MerchantRepository();
