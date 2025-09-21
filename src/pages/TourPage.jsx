import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useOffline } from '../context/OfflineContext'
import 'aframe'

const TourPage = () => {
  const { monasteryId } = useParams()
  const { downloadedContent, downloadContentPack, isDownloading, getOfflineContent } = useOffline()
  const [showHotspotInfo, setShowHotspotInfo] = useState(null)
  const [monastery, setMonastery] = useState(null)

  const monasteries = {
    'rumtek': {
      name: 'Rumtek Monastery',
      image360: '/assets/images/Rumtek_Monastery.webp',
      hotspots: [
        { id: 1, position: '0 2 -5', title: 'Golden Stupa', description: 'The magnificent golden stupa contains sacred relics and is the centerpiece of the monastery.' },
        { id: 2, position: '3 1 -3', title: 'Prayer Wheels', description: 'These prayer wheels contain mantras that spread blessings when spun.' },
        { id: 3, position: '-2 1.5 -4', title: 'Buddha Statue', description: 'This ancient Buddha statue has been blessing visitors for centuries.' }
      ]
    },
    'pemayangtse': {
      name: 'Pemayangtse Monastery',
      image360: '/assets/images/Pemayangtse Monastery.jpeg',
      hotspots: [
        { id: 1, position: '0 2 -4', title: 'Main Altar', description: 'The main altar houses precious Buddhist scriptures and artifacts.' },
        { id: 2, position: '2 1 -3', title: 'Thangka Paintings', description: 'These traditional Tibetan paintings depict Buddhist deities and teachings.' }
      ]
    },
    'tashiding': {
      name: 'Tashiding Monastery',
      image360: '/assets/images/Tashiding Monastery.jpg',
      hotspots: [
        { id: 1, position: '0 1.5 -5', title: 'Sacred Chorten', description: 'This sacred chorten is believed to cleanse sins of those who visit with pure heart.' },
        { id: 2, position: '-3 1 -2', title: 'Meditation Hall', description: 'Monks gather here for daily prayers and meditation sessions.' }
      ]
    }
  }

  useEffect(() => {
    if (monasteryId && monasteries[monasteryId]) {
      setMonastery(monasteries[monasteryId])
    } else if (!monasteryId) {
      // Show monastery selection
      setMonastery(null)
    }
  }, [monasteryId])

  const handleDownloadContent = async () => {
    if (monasteryId) {
      await downloadContentPack(monasteryId)
    }
  }

  const handleHotspotClick = (hotspot) => {
    setShowHotspotInfo(hotspot)
  }

  if (!monasteryId) {
    return (
      <div className="min-h-screen pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-serif font-black text-gradient mb-4 tracking-wide">
              360° Virtual Tours
            </h1>
            <p className="text-lg text-white font-semibold drop-shadow-md">
              Select a monastery to begin your immersive virtual tour
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(monasteries).map(([id, monastery]) => (
              <Link key={id} to={`/tours/${id}`} className="monastery-card">
                <div className="h-48 bg-gray-200 rounded-t-xl overflow-hidden">
                  <img 
                    src={monastery.image360} 
                    alt={monastery.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPjM2MMKwIFZpZXc8L3RleHQ+PC9zdmc+'
                    }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-black text-gradient mb-2 tracking-wide">
                    {monastery.name}
                  </h3>
                  <p className="text-slate-200 mb-4 font-medium">
                    Experience this sacred monastery in immersive 360°
                  </p>
                  <div className="text-amber-300 font-bold">
                    Start Virtual Tour →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!monastery) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Monastery not found</h1>
          <Link to="/tours" className="btn-primary">
            Back to Tours
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Tour Controls */}
      <div className="absolute top-20 left-4 z-50 space-y-4">
        <Link 
          to="/tours" 
          className="block glass-card hover:bg-slate-800/50 text-white px-4 py-2 rounded-lg font-bold transition-all"
        >
          ← Back to Tours
        </Link>
        
        <div className="glass-card p-4 max-w-xs">
          <h3 className="font-serif font-bold text-gradient mb-2">{monastery.name}</h3>
          <p className="text-sm text-slate-200 mb-3 font-medium">
            Click on the glowing hotspots to learn more about different areas
          </p>
          
          {!downloadedContent.has(monasteryId) && (
            <button
              onClick={handleDownloadContent}
              disabled={isDownloading}
              className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
            >
              {isDownloading ? 'Downloading...' : 'Download for Offline'}
            </button>
          )}
          
          {downloadedContent.has(monasteryId) && (
            <div className="flex items-center text-emerald-300 text-sm font-semibold">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
              Available Offline
            </div>
          )}
        </div>

        <Link 
          to={`/narration/${monasteryId}`}
          className="block bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-4 py-2 rounded-lg font-bold transition-all text-center shadow-lg"
        >
          🎧 Audio Guide
        </Link>
      </div>

      {/* 360° Scene */}
      <a-scene 
        embedded 
        style={{ height: '100vh', width: '100%' }}
        vr-mode-ui="enabled: false"
        cursor="rayOrigin: mouse"
      >
        <a-sky 
          src={monastery.image360}
          onError={() => {
            // Fallback to a solid color if image fails to load
            document.querySelector('a-sky').setAttribute('color', '#87CEEB')
          }}
        />
        
        {/* Hotspots */}
        {monastery.hotspots.map((hotspot) => (
          <a-sphere
            key={hotspot.id}
            position={hotspot.position}
            radius="0.1"
            color="#FFD700"
            animation="property: scale; to: 1.2 1.2 1.2; dir: alternate; dur: 1000; loop: true"
            onClick={() => handleHotspotClick(hotspot)}
            className="cursor-pointer"
          />
        ))}

        {/* Camera */}
        <a-camera>
          <a-cursor
            animation__click="property: scale; startEvents: click; from: 0.1 0.1 0.1; to: 1 1 1; dur: 150"
            animation__fusing="property: scale; startEvents: fusing; from: 1 1 1; to: 0.1 0.1 0.1; dur: 1500"
            geometry="primitive: ring; radiusInner: 0.02; radiusOuter: 0.03"
            material="color: white; shader: flat"
          />
        </a-camera>
      </a-scene>

      {/* Hotspot Info Modal */}
      {showHotspotInfo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="glass-card max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-serif font-bold text-gradient">
                {showHotspotInfo.title}
              </h3>
              <button
                onClick={() => setShowHotspotInfo(null)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-slate-200 mb-6 font-medium">
              {showHotspotInfo.description}
            </p>
            <button
              onClick={() => setShowHotspotInfo(null)}
              className="w-full btn-primary"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TourPage