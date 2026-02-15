const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./src/db/db');
require('dotenv').config();

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());

app.use('/uploads', express.static('uploads'));
app.use('/videos', express.static('uploads/videos'));

connectDB();

app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/food', require('./src/routes/food.routes'));

app.get('/', (req, res) => {
    res.json({ message: 'Food API Working!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
});
