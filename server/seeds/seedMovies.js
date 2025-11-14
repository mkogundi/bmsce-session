const mongoose = require('mongoose');
const Movie = require('../models/Movie');
require('dotenv').config();

const seedData = [
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81315'),
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8130e'),
      name: 'Sci-Fi',
      description: 'Science fiction and futuristic storytelling',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 1999,
    director: 'Lana Wachowski, Lilly Wachowski',
    rating: 8.7,
    posterUrl: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81316'),
    title: 'Inception',
    description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8130e'),
      name: 'Sci-Fi',
      description: 'Science fiction and futuristic storytelling',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 2010,
    director: 'Christopher Nolan',
    rating: 8.8,
    posterUrl: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81317'),
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8130f'),
      name: 'Action',
      description: 'High-octane action and adventure',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 2008,
    director: 'Christopher Nolan',
    rating: 9.0,
    posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81318'),
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8130e'),
      name: 'Sci-Fi',
      description: 'Science fiction and futuristic storytelling',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 2014,
    director: 'Christopher Nolan',
    rating: 8.6,
    posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81319'),
    title: 'The Avengers',
    description: 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8130f'),
      name: 'Action',
      description: 'High-octane action and adventure',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 2012,
    director: 'Joss Whedon',
    rating: 8.0,
    posterUrl: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8131a'),
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81311'),
      name: 'Drama',
      description: 'Compelling dramatic narratives',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 1994,
    director: 'Frank Darabont',
    rating: 9.3,
    posterUrl: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8131b'),
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81311'),
      name: 'Drama',
      description: 'Compelling dramatic narratives',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 1994,
    director: 'Robert Zemeckis',
    rating: 8.8,
    posterUrl: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8131c'),
    title: 'Gladiator',
    description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8130f'),
      name: 'Action',
      description: 'High-octane action and adventure',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 2000,
    director: 'Ridley Scott',
    rating: 8.5,
    posterUrl: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8131d'),
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81310'),
      name: 'Crime',
      description: 'Crime and thriller stories',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 1972,
    director: 'Francis Ford Coppola',
    rating: 9.2,
    posterUrl: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  },
  {
    _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a8131e'),
    title: 'Titanic',
    description: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.',
    genre: {
      _id: new mongoose.Types.ObjectId('6915f45003e4cc8d27a81312'),
      name: 'Romance',
      description: 'Love stories and romantic dramas',
      createdAt: new Date('2025-11-13T15:08:00.858Z'),
      __v: 0
    },
    year: 1997,
    director: 'James Cameron',
    rating: 7.9,
    posterUrl: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
    createdAt: new Date('2025-11-13T15:08:00.951Z'),
    __v: 0
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/moviesdb', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  await Movie.deleteMany({});
  await Movie.insertMany(seedData);
  console.log('Seeded movie data!');
  mongoose.disconnect();
}

seed();
