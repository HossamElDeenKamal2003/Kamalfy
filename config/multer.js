const multer = require('multer');
const path = require('path');
const fs = require('fs');

// تأكد من وجود مجلد مؤقت للرفع
const tempDir = path.join(__dirname, '../../uploads/temp');
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

// إعداد التخزين
const storage = multer.memoryStorage(); // يخزن الملف في الذاكرة مؤقتاً (buffer)
  // لو حابب تخزينه مباشرة على القرص استخدم diskStorage

// إعداد الفلتر للتحقق من نوع الملف (اختياري)
function fileFilter(req, file, cb) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG and PNG images are allowed'), false);
  }
}

// الحد الأقصى لحجم الملف (مثلاً 2MB)
const limits = {
  fileSize: 10 * 1024 * 1024,
};

// تكوين Multer
const upload = multer({ storage, fileFilter, limits });

module.exports = upload;
