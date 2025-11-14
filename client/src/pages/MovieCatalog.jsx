import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import './MovieCatalog.css';

function MovieCatalog() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3001/api/movies')
      .then(res => {
        setMovies(res.data.movies);
        setFilteredMovies(res.data.movies);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch movies');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const filtered = movies.filter(movie => {
      const search = searchTerm.toLowerCase();
      return (
        movie.title.toLowerCase().includes(search) ||
        movie.genre.name.toLowerCase().includes(search) ||
        movie.year.toString().includes(search)
      );
    });
    setFilteredMovies(filtered);
  }, [searchTerm, movies]);

  if (loading) return <div className="catalog-loading">Loading...</div>;
  if (error) return <div className="catalog-error">{error}</div>;

  return (
    <>
      <Navbar />
      <div className="movie-catalog">
        <h2 className="catalog-title">Movie Catalog</h2>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search by title, genre, or year..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="movie-list">
          {filteredMovies.length > 0 ? (
            filteredMovies.map(movie => (
            <div className="movie-card" key={movie._id}>
              <div className="movie-poster-container">
                <img src={movie.posterUrl} alt={movie.title} className="movie-poster" />
                <div className="rating-badge">⭐ {movie.rating}</div>
                <div className="movie-overlay">
                  <div className="overlay-content">
                    <p className="movie-year">📅 {movie.year}</p>
                    <p className="movie-genre">🎬 {movie.genre.name}</p>
                    <p className="movie-director">🎥 {movie.director}</p>
                  </div>
                </div>
              </div>
              <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <p className="movie-description">{movie.description}</p>
              </div>
            </div>
          ))
          ) : (
            <div className="no-results">No movies found matching "{searchTerm}"</div>
          )}
        </div>
      </div>
    </>
  );
}

export default MovieCatalog;
