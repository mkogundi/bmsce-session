import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css'
import bannerImage from './assets/banner.jpg'
import Navbar from './components/Navbar'
import MovieCatalog from './pages/MovieCatalog'

function Home() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <div className="banner-container">
        <img src={bannerImage} alt="Banner" className="banner-image" />
        <div className="banner-content">
          <div className="banner-title">
            <span className="banner-icon">🎬</span>
            The Movies Hub
          </div>
          <div className="banner-subtitle">
            Cinematic Odyssey : The magic of movies
          </div>
          <button className="browse-btn" onClick={() => navigate('/catalog')}>Browse Movies</button>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<MovieCatalog />} />
      </Routes>
    </Router>
  );
}

export default App
