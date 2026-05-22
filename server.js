// server.js — Application entry point
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Root route — sanity check
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the Books API',
    endpoints: {
      getAll: 'GET /items',
      getOne: 'GET /items/:id',
      create: 'POST /items',
      update: 'PUT /items/:id',
      delete: 'DELETE /items/:id'
    }
  });
});

// Mount the book routes at /items
app.use('/items', bookRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
