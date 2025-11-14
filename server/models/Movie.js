const mongoose = require('mongoose');

const GenreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
}, { timestamps: true });

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  genre: { type: GenreSchema, required: true },
  year: Number,
  director: String,
  rating: Number,
  posterUrl: String,
}, { timestamps: true });

module.exports = mongoose.model('Movie', MovieSchema);
