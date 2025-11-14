const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Movie = require('./models/Movie');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/moviesdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Movies route
app.get('/api/movies', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const total = await Movie.countDocuments();
    const movies = await Movie.find().skip(skip).limit(limit);
    const pages = Math.ceil(total / limit);
    res.json({
      movies,
      total,
      page,
      pages,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Define a route for the root URL
app.get('/', (req, res) => {
  res.send('<h1>Hello, Express!</h1>');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});