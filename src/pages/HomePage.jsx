import { Link } from 'react-router-dom'
import { useOffline } from '../context/OfflineContext'

const HomePage = () => {
  const { isOnline } = useOffline()

  const monasteries = [
    {
      id: 'rumtek',
      name: 'Rumtek Monastery',
      description: 'The largest monastery in Sikkim, known for its golden stupa and rich Buddhist heritage.',
      image: '/assets/images/Rumtek_Monastery.webp'
    },
    {
      id: 'pemayangtse',
      name: 'Pemayangtse Monastery',
      description: 'One of the oldest monasteries in Sikkim, perched on a hilltop with stunning views.',
      image: '/assets/images/Pemayangtse Monastery.jpeg'
    },
    {
      id: 'tashiding',
      name: 'Tashiding Monastery',
      description: 'Sacred monastery believed to cleanse sins of those who visit with pure heart.',
      image: '/assets/images/Tashiding Monastery.jpg'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Snowfall Effect */}
      <div className="snowfall-container">
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
        <div className="snowflake">❅</div>
        <div className="snowflake">❆</div>
        <div className="snowflake">❄</div>
      </div>
      
      {/* Hero Section */}
      <section className="relative text-white min-h-screen flex items-center justify-center">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center">
            <div className="mb-8 animate-fade-in-up">
              <h1 className="text-6xl md:text-8xl font-serif font-black mb-6 text-gradient leading-tight tracking-wide">
                Monastik Sikkim
              </h1>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8"></div>
            </div>
            
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-white leading-relaxed font-semibold animate-fade-in-up animation-delay-300 drop-shadow-lg">
              Journey through the sacred monasteries of Sikkim with immersive 360° tours, 
              ancient digital archives, and guided spiritual narrations
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up animation-delay-600">
              <Link to="/tours" className="btn-primary group">
                <span className="flex items-center">
                  Start Virtual Tour
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
              <Link to="/map" className="btn-secondary group">
                <span className="flex items-center">
                  Explore Sacred Map
                  <svg className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Status indicator */}
        <div className="absolute top-6 right-6">
          <div className={`flex items-center space-x-3 px-4 py-2 rounded-2xl text-sm backdrop-blur-xl border transition-all duration-300 ${
            isOnline 
              ? 'bg-emerald-500/20 border-emerald-400/30 text-emerald-200' 
              : 'bg-red-500/20 border-red-400/30 text-red-200'
          }`}>
            <div className={`w-2 h-2 rounded-full animate-pulse ${
              isOnline ? 'bg-emerald-400' : 'bg-red-400'
            }`}></div>
            <span className="font-medium">{isOnline ? 'Online' : 'Offline'}</span>
          </div>
        </div>
      </section>

      {/* Featured Monasteries */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-black text-gradient mb-6 tracking-wide">
              Sacred Monasteries
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-md">
              Discover the spiritual heritage of Sikkim through our curated collection 
              of monastery experiences, each telling a story of devotion and enlightenment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {monasteries.map((monastery, index) => (
              <div 
                key={monastery.id} 
                className="monastery-card group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative h-64 overflow-hidden rounded-t-3xl">
                  <img 
                    src={monastery.image} 
                    alt={monastery.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2FhYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk1vbmFzdGVyeSBJbWFnZTwvdGV4dD48L3N2Zz4='
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-black text-gradient mb-3 tracking-wide">
                    {monastery.name}
                  </h3>
                  <p className="text-slate-200 mb-6 leading-relaxed font-medium">
                    {monastery.description}
                  </p>
                  
                  <div className="flex flex-col space-y-3">
                    <Link 
                      to={`/tours/${monastery.id}`}
                      className="btn-primary text-center group/btn"
                    >
                      <span className="flex items-center justify-center">
                        360° Virtual Tour
                        <svg className="w-4 h-4 ml-2 group-hover/btn:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </span>
                    </Link>
                    
                    <Link 
                      to={`/narration/${monastery.id}`}
                      className="btn-secondary text-center group/btn"
                    >
                      <span className="flex items-center justify-center">
                        Sacred Narration
                        <svg className="w-4 h-4 ml-2 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M9 12a1 1 0 01-1-1V8a1 1 0 011-1h1l4-4v16l-4-4H9z" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gradient mb-4 tracking-wide">
              Spiritual Journey Features
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                {/* Temple/Monastery Icon */}
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                  <path d="M12 4.5L4.5 8.5v8c0 4.28 2.79 7.61 7.5 8.5 4.71-.89 7.5-4.22 7.5-8.5v-8L12 4.5z" fill="rgba(255,255,255,0.3)"/>
                  <circle cx="12" cy="12" r="3" fill="rgba(255,255,255,0.8)"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gradient-secondary mb-3">360° Virtual Tours</h3>
              <p className="text-slate-300 leading-relaxed font-medium">Immersive monastery experiences with interactive sacred hotspots</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                {/* Prayer Beads/Mala Icon */}
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="6" r="2"/>
                  <circle cx="6.5" cy="9" r="1.5"/>
                  <circle cx="17.5" cy="9" r="1.5"/>
                  <circle cx="4" cy="14" r="1.5"/>
                  <circle cx="20" cy="14" r="1.5"/>
                  <circle cx="6.5" cy="19" r="1.5"/>
                  <circle cx="17.5" cy="19" r="1.5"/>
                  <circle cx="12" cy="21" r="2"/>
                  <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fillOpacity="0.6"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gradient-secondary mb-3">Sacred Narrations</h3>
              <p className="text-slate-300 leading-relaxed font-medium">Guided spiritual storytelling about monastery history and wisdom</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                {/* Ancient Scroll Icon */}
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 2c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2H6zm0 2h12v16H6V4z"/>
                  <path d="M8 6h8v2H8V6zm0 4h8v2H8v-2zm0 4h6v2H8v-2z" fillOpacity="0.7"/>
                  <circle cx="19" cy="5" r="1" fill="rgba(255,255,255,0.8)"/>
                  <circle cx="19" cy="19" r="1" fill="rgba(255,255,255,0.8)"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gradient-secondary mb-3">Digital Archives</h3>
              <p className="text-slate-300 leading-relaxed font-medium">Ancient manuscripts, murals, and sacred historical artifacts</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl">
                {/* Mountain/Sacred Peak Icon */}
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L4 12h2l6-8 6 8h2L12 2z"/>
                  <path d="M8 12l4-5.5L16 12v8H8v-8z" fillOpacity="0.6"/>
                  <path d="M6 20h12v2H6v-2z"/>
                  <circle cx="12" cy="8" r="1.5" fill="rgba(255,255,255,0.9)"/>
                  <path d="M10 16h4v2h-4v-2z" fill="rgba(255,255,255,0.8)"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gradient-secondary mb-3">Sacred Map</h3>
              <p className="text-slate-300 leading-relaxed font-medium">Navigate holy sites with detailed spiritual location insights</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage