const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// Multer for video uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/videos';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only video files allowed!'), false);
    }
  }
});

// Middleware - ✅ FIX HERE!
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.static('uploads'));  // ✅ Serve uploads folder
app.use('/videos', express.static(path.join(__dirname, 'uploads/videos')));  // ✅ Absolute path


// Video upload endpoint
app.post('/api/food', upload.single('video'), (req, res) => {
  console.log('Video uploaded:', req.file);
  console.log('Form data:', req.body);
  
  res.json({
    success: true,
    message: 'Video uploaded successfully!',
    file: req.file,
    videoUrl: `http://localhost:3000/videos/${req.file.filename}`
  });
});

module.exports = app;
