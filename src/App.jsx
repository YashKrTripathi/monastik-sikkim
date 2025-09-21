import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import TourPage from './pages/TourPage'
import NarrationPage from './pages/NarrationPage'
import MapPage from './pages/MapPage'
import ArchivesPage from './pages/ArchivesPage'
import BookingPage from './pages/BookingPage'
import { OfflineProvider } from './context/OfflineContext'

function App() {
  return (
    <OfflineProvider>
      <Router>
        <div className="min-h-screen relative overflow-hidden">
          {/* Animated Background */}
          <div 
            className="fixed inset-0 z-0 animate-slow-zoom"
            style={{
              backgroundImage: 'url(/assets/images/himalayan-monastery-background.JPG)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              transform: 'scale(1.1)'
            }}
          />
          
          {/* Animated Gradient Overlay */}
          <div className="fixed inset-0 z-10 bg-gradient-to-br from-indigo-900/40 via-purple-900/30 to-amber-900/40 animate-gradient-shift" />
          
          {/* Floating Particles */}
          <div className="fixed inset-0 z-20">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-amber-400/30 rounded-full animate-float-slow" />
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400/40 rounded-full animate-float-medium" />
            <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-purple-400/20 rounded-full animate-float-fast" />
            <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-amber-300/30 rounded-full animate-float-slow" />
          </div>
          
          {/* Content */}
          <div className="relative z-30">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/tours" element={<TourPage />} />
              <Route path="/tours/:monasteryId" element={<TourPage />} />
              <Route path="/narration/:monasteryId" element={<NarrationPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/archives" element={<ArchivesPage />} />
              <Route path="/booking" element={<BookingPage />} />
            </Routes>
          </div>
        </div>
      </Router>
    </OfflineProvider>
  )
}

export default App