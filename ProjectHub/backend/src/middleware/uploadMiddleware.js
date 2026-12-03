const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_'));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedExtensions = /pdf|docx|doc|txt|zip|tar|gz|png|jpg|jpeg|pptx|ppt/;
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExtensions.test(ext.slice(1))) {
    cb(null, true);
  } else {
    cb(new Error('File format not supported. Please upload PDF, Word, PowerPoint, Text, or Zip file.'));
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max
  fileFilter: fileFilter,
});

module.exports = upload;
