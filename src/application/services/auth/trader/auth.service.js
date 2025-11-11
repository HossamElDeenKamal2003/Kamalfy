const merchantRepo = require('./auth.repostory');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { sendMail } = require('../../../../../config/otp');
const path = require('path');
const fs = require('fs');

function generateOtp() {
  let numbers = [];
  for (let i = 0; i < 6; i++) {
    numbers.push(Math.floor(Math.random() * 10));
  }
  return numbers.join(''); // تحويل OTP إلى string
}

function generateUID() {
  // generate 3 random digits
  const digits = Math.floor(100 + Math.random() * 900);
  return `T${digits}`;
}

class MerchantService {
    async signup({ name, email, phoneNumber, password, storeName, plan, status, subDomain, logoFile }) {
    // Validation
    if (!name || !email || !phoneNumber || !password || !storeName || !plan || !status || !subDomain) {
        throw new Error('All required fields must be provided for merchant signup');
    }

    // Check existing email/phone
    const existingEmail = await merchantRepo.findByEmail(email);
    if (existingEmail) throw new Error('Email already registered');

    const existingPhone = await merchantRepo.findByPhoneNumber(phoneNumber);
    if (existingPhone) throw new Error('Phone number already exists');

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Prepare payload
    const payload = {
        name,
        email,
        UID: generateUID(),
        phoneNumber,
        password: hashedPassword,
        storeName, 
        plan,
        status,
        subDomain,
        logo: null, 
    };

        if (logoFile) {
        const tempDir = path.join(__dirname, '../../../../uploads/temp');

        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }

        const tempPath = path.join(tempDir, logoFile.originalname); 
        fs.writeFileSync(tempPath, logoFile.buffer);
        payload.logo = path.join("/uploads/temp", logoFile.originalname);
        }


    // Create merchant in DB
    const newMerchant = await merchantRepo.create(payload);

    return {
        success: true,
        merchant: {
        UID: merchant.UID,
        template: merchant.template,
        name: newMerchant.name,
        email: newMerchant.email,
        phoneNumber: newMerchant.phoneNumber,
        storeName: newMerchant.storeName,
        logo: newMerchant.logo,
        status: newMerchant.status,
        },
    };
    }


  // Login
  async login({ phoneNumber, email, password }) {
    if ((!phoneNumber && !email) || !password) {
      return { success: false, message: "All fields are required" };
    }

    let merchant;
    if (email) {
      merchant = await merchantRepo.findByEmail(email); 
    } else {
      merchant = await merchantRepo.findByPhoneNumber(phoneNumber);
    }

    if (!merchant) return { success: false, message: "User not found" };

    const isMatch = await bcrypt.compare(password, merchant.password);
    if (!isMatch) return { success: false, message: "Incorrect password" };

    // OTP for unverified users
    if (merchant.verify === false) {
      const otp = generateOtp();

      if (merchant.email) {
        await merchantRepo.findOneAndUpdateOtp(merchant.email, null, otp);
        await sendMail(merchant.email, "Kamalfy OTP", otp);
      }
      // SMS logic can go here if phoneNumber exists
    }

    const token = jwt.sign(
      {
        id: merchant._id,
        email: merchant.email,
        subDomain: merchant.subDomain,
        phoneNumber: merchant.phoneNumber,
      },
      process.env.jwt, 
      { expiresIn: '7d' }
    );

    return {
      success: true,
      merchant: {
        UID: merchant.UID,
        name: merchant.name,
        template: merchant.template,
        email: merchant.email,
        phoneNumber: merchant.phoneNumber,
        storeName: merchant.storeName,
        logo: merchant.logo,
        status: merchant.status,
      },
      token,
    };
  }

//   // Update logo after signup
//   async updateLogo({ merchantId, logoFile }) {
//     if (!logoFile) throw new Error("Logo file is required");

//     const tempPath = path.join(__dirname, '../../../uploads/temp', logoFile.filename);
//     fs.writeFileSync(tempPath, logoFile.buffer); // store locally

//     const updatedMerchant = await merchantRepo.update(merchantId, { logo: logoFile.filename });

//     return {
//       success: true,
//       merchant: {
//         name: updatedMerchant.name,
//         email: updatedMerchant.email,
//         phoneNumber: updatedMerchant.phoneNumber,
//         storeName: updatedMerchant.storeName,
//         logo: updatedMerchant.logo,
//         status: updatedMerchant.status,
//       },
//     };
//   }
}

module.exports = new MerchantService();
