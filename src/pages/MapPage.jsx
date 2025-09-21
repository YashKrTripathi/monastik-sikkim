import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const MapPage = () => {
  const [selectedMonastery, setSelectedMonastery] = useState(null)

  const monasteries = [
    {
      id: 'rumtek',
      name: 'Rumtek Monastery',
      position: [27.3389, 88.5583],
      description: 'The largest monastery in Sikkim, seat of the Karmapa',
      details: {
        founded: '1960s',
        order: 'Kagyu',
        altitude: '1,550m',
        significance: 'Seat of the 16th Karmapa'
      }
    },
    {
      id: 'pemayangtse',
      name: 'Pemayangtse Monastery',
      position: [27.3167, 88.2167],
      description: 'One of the oldest monasteries in Sikkim',
      details: {
        founded: '1705',
        order: 'Nyingma',
        altitude: '2,085m',
        significance: 'Perfect Sublime Lotus'
      }
    },
    {
      id: 'tashiding',
      name: 'Tashiding Monastery',
      position: [27.3333, 88.2833],
      description: 'Most sacred monastery believed to cleanse sins',
      details: {
        founded: '1717',
        order: 'Nyingma',
        altitude: '1,465m',
        significance: 'Sacred Chorten Thongwa Rangdol'
      }
    }
  ]

  // Custom monastery icon
  const monasteryIcon = new L.Icon({
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiNEQzI2MjYiLz4KPHN2ZyB4PSI4IiB5PSI4IiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPgo8cGF0aCBkPSJNMTIgMkw0IDlWMjFIMjBWOUwxMiAyWk0xOCAxOUg2VjEwTDEyIDQuNUwxOCAxMFYxOVoiLz4KPHN2Zz4KPC9zdmc+',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  })

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="glass-card mx-4 mt-4 border-amber-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-serif font-black text-gradient mb-2 tracking-wide">
            Interactive Monastery Map
          </h1>
          <p className="text-slate-200 font-semibold">
            Explore the sacred monasteries of Sikkim and plan your spiritual journey
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-screen">
        {/* Map */}
        <div className="flex-1 relative">
          <MapContainer
            center={[27.3333, 88.3833]}
            zoom={10}
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {monasteries.map((monastery) => (
              <Marker
                key={monastery.id}
                position={monastery.position}
                icon={monasteryIcon}
                eventHandlers={{
                  click: () => setSelectedMonastery(monastery)
                }}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {monastery.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {monastery.description}
                    </p>
                    <Link
                      to={`/tours/${monastery.id}`}
                      className="inline-block bg-primary-600 text-white px-3 py-1 rounded text-sm hover:bg-primary-700 transition-colors"
                    >
                      Start Tour
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Map Legend */}
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 z-10">
            <h3 className="font-semibold text-gray-900 mb-2">Legend</h3>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-monastery-red rounded-full"></div>
              <span className="text-sm text-gray-600">Monastery</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Click markers for details
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-96 glass-card border-l border-amber-400/20 overflow-y-auto">
          {selectedMonastery ? (
            <div className="p-6">
              <div className="mb-6">
                <button
                  onClick={() => setSelectedMonastery(null)}
                  className="text-primary-600 hover:text-primary-700 mb-4 flex items-center"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to list
                </button>
                
                <h2 className="text-2xl font-serif font-black text-gradient mb-2 tracking-wide">
                  {selectedMonastery.name}
                </h2>
                <p className="text-slate-200 mb-4 font-medium">
                  {selectedMonastery.description}
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-bold text-amber-300">Founded</h4>
                    <p className="text-slate-200 font-medium">{selectedMonastery.details.founded}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-300">Order</h4>
                    <p className="text-slate-200 font-medium">{selectedMonastery.details.order}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-300">Altitude</h4>
                    <p className="text-slate-200 font-medium">{selectedMonastery.details.altitude}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-300">Coordinates</h4>
                    <p className="text-slate-200 text-sm font-medium">
                      {selectedMonastery.position[0].toFixed(4)}, {selectedMonastery.position[1].toFixed(4)}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-amber-300 mb-1">Significance</h4>
                  <p className="text-slate-200 font-medium">{selectedMonastery.details.significance}</p>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  to={`/tours/${selectedMonastery.id}`}
                  className="block w-full btn-primary text-center"
                >
                  Start 360° Tour
                </Link>
                <Link
                  to={`/narration/${selectedMonastery.id}`}
                  className="block w-full btn-secondary text-center"
                >
                  Audio Guide
                </Link>
                <Link
                  to="/booking"
                  className="block w-full bg-monastery-gold hover:bg-yellow-500 text-white py-3 px-6 rounded-lg font-medium transition-colors text-center"
                >
                  Book Accommodation
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <h2 className="text-xl font-serif font-black text-gradient mb-4 tracking-wide">
                Monasteries in Sikkim
              </h2>
              <p className="text-slate-200 mb-6 font-medium">
                Click on a monastery marker on the map or select from the list below to learn more.
              </p>

              <div className="space-y-4">
                {monasteries.map((monastery) => (
                  <div
                    key={monastery.id}
                    onClick={() => setSelectedMonastery(monastery)}
                    className="p-4 border border-amber-400/30 rounded-xl hover:border-amber-400/60 hover:bg-slate-800/30 cursor-pointer transition-all duration-300 backdrop-blur-sm"
                  >
                    <h3 className="font-bold text-gradient-secondary mb-1">
                      {monastery.name}
                    </h3>
                    <p className="text-sm text-slate-300 mb-2 font-medium">
                      {monastery.description}
                    </p>
                    <div className="flex justify-between items-center text-xs text-slate-400 font-medium">
                      <span>Founded: {monastery.details.founded}</span>
                      <span>{monastery.details.order} Order</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-xl border border-amber-400/30 backdrop-blur-sm">
                <h3 className="font-bold text-amber-300 mb-2">
                  Planning Your Visit
                </h3>
                <ul className="text-sm text-slate-200 space-y-1 font-medium">
                  <li>• Best time to visit: March to May, September to November</li>
                  <li>• Dress modestly and remove shoes before entering</li>
                  <li>• Photography may be restricted in certain areas</li>
                  <li>• Respect ongoing prayers and meditation sessions</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MapPage