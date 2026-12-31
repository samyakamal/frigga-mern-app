const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');
const resourceRoutes = require('./routes/resourceRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, ).then(() => {
  console.log('MongoDB connected successfully');
}) .catch((err) => {
  console.error('MongoDB connection error:', err);
});

// Routes
app.use('/api/resources', resourceRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  const timestamp = new Date().toISOString();
  res.status(200).json({
    success: true,
    data: { status: 'ok', timestamp },
    environment: process.env.NODE_ENV || 'development'
  });
});

// Global error handler (last, catches errors from routes)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});