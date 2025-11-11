const express = require('express');
const connectDB = require('./config/db.config');
const dotenv = require('dotenv');
const cors = require('cors');
const routes = require('./src/interface/routers/index');
const path = require('path');
dotenv.config();

// 🟢 Create Express App
const app = express();

// 🟢 Connect to Database
connectDB();
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 🟢 Middleware
app.use(cors({
  origin: '*', // ممكن تحدد الدومين بتاع الفرونت هنا بعدين
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 🟢 Parse JSON Request Body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🟢 Register Routes
app.use('/', routes);

// 🟢 Start Server
const PORT = 3002 || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});
