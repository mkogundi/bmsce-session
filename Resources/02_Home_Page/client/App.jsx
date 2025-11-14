import './App.css'
import bannerImage from './assets/banner.jpg'
import Navbar from './components/Navbar'

function App() {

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
          <button className="browse-btn">Browse Movies</button>
        </div>
      </div>
    </>
  )
}

export default App
