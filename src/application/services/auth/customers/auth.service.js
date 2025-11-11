const CustomerRepository = require('./auth.repository');
const { sendMail } = require('../../../../../config/otp');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
function generateOtp() {
  let numbers = [];
  for (let i = 0; i < 6; i++) {
    numbers.push(Math.floor(Math.random() * 10));
  }
  return numbers.join(''); // تحويل OTP إلى string
}
class CustomerService {
  async signup({ subDomain, name, email, password, phone, address, city, country }) {
    if (!subDomain || !name || !email || !phone || !address || !city || !country || !password) {
      return {
        success: false,
        message: "All fields are required"
      };
    }

    const merchant = await CustomerRepository.findMerchant(subDomain);
    if (!merchant) {
      return {
        success: false,
        message: "Merchant not found"
      };
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const payload = {
      merchantId: merchant._id,
      name,
      email,
      phone,
      address,
      city,
      country,
      password: hashedPassword
    };

    const newCustomer = await CustomerRepository.create(payload);

    return {
      success: true,
      message: "Customer created successfully",
      newCustomer: {
        name: newCustomer.name,
        email: newCustomer.email
      }
    };
  }

 async login({ phone, email, password, subDomain }) {
     if ((!phone && !email) || !password || !subDomain) {
       return { success: false, message: "All fields are required" };
     }
 
     let customer;
     if (email) {
       customer = await CustomerRepository.findByEmail(email, subDomain); 
     } else {
       customer = await CustomerRepository.findByPhoneNumber(phone, subDomain);
     }
 
     if (!customer) return { success: false, message: "User not found" };
     console.log("customer : ", customer)
     const isMatch = await bcrypt.compare(password, customer.password);
     if (!isMatch) return { success: false, message: "Incorrect password" };
 
     // OTP for unverified users
     if (customer.verify === false) {
       const otp = generateOtp(); 
 
       if (customer.email) {
         await CustomerRepository.findOneAndUpdateOtp(customer.email, null, otp);
         await sendMail(customer.email, "Kamalfy OTP", otp);
       }
       // SMS logic can go here if phoneNumber exists
       if(!customer.email){
         const phoneNumber = customer.phone;
         await CustomerRepository.findOneAndUpdateOtp(phoneNumber, null, otp);
         await sendMail(customer.phone, "Kamalfy OTP", otp);
       }
     }
 
     const token = jwt.sign(
       {
         id: customer._id,
         name: customer.name,
         email: customer.email,
         phoneNumber: customer.phoneNumber,
       },
       process.env.jwt, 
       { expiresIn: '7d' }
     );
 
     return {
       success: true,
       customer: {
         name: customer.name,
         email: customer.email,
         phoneNumber: customer.phone,
       },
       token,
     };
    }
}

module.exports = new CustomerService();
