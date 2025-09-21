import { useParams, Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { useOffline } from '../context/OfflineContext'

const NarrationPage = () => {
  const { monasteryId } = useParams()
  const { getOfflineContent, isOnline } = useOffline()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showGPSSimulation, setShowGPSSimulation] = useState(true)
  const [enteredPrayerHall, setEnteredPrayerHall] = useState(false)
  const audioRef = useRef(null)

  const narrationData = {
    'rumtek': {
      name: 'Rumtek Monastery',
      text: `Welcome to Rumtek Monastery, the largest monastery in Sikkim and the seat of the Karmapa. 
      
      Built in the 1960s, this magnificent monastery is a perfect replica of the original Rumtek Monastery in Tibet. As you enter the main hall, notice the intricate woodwork and the golden stupa that dominates the center.
      
      The monastery houses over 300 monks and serves as a center for Buddhist learning. The walls are adorned with beautiful thangka paintings depicting various Buddhist deities and the life of Buddha.
      
      Listen carefully, and you might hear the deep resonant chanting of monks during their daily prayers, a sound that has echoed through these halls for decades.`,
      audioFile: '/assets/audio/rumtek-narration.mp3',
      duration: 180 // 3 minutes
    },
    'pemayangtse': {
      name: 'Pemayangtse Monastery',
      text: `You are now entering Pemayangtse Monastery, one of the oldest and most important monasteries in Sikkim, built in 1705.
      
      The name "Pemayangtse" means "Perfect Sublime Lotus" in Tibetan. This monastery belongs to the Nyingma order of Tibetan Buddhism and houses some of the most precious Buddhist artifacts in the region.
      
      As you walk through the prayer hall, observe the seven-tiered wooden sculpture called "Zangdok Palri" which represents the heavenly palace of Guru Rinpoche. This masterpiece took five years to complete.
      
      The monastery offers breathtaking views of the Kanchenjunga range, making it not just a spiritual center but also a place of natural beauty.`,
      audioFile: '/assets/audio/pemayangtse-narration.mp3',
      duration: 165 // 2 minutes 45 seconds
    },
    'tashiding': {
      name: 'Tashiding Monastery',
      text: `Welcome to Tashiding Monastery, the most sacred monastery in Sikkim, believed to cleanse the sins of those who visit with a pure heart.
      
      Built in 1717, this monastery sits atop a hill between the Rathong and Rangeet rivers. The location was chosen because it resembles a celestial palace when viewed from afar.
      
      The main attraction here is the sacred chorten (stupa) called "Thongwa Rangdol" which means "Salvation by Sight." It is believed that simply seeing this chorten can cleanse one's sins.
      
      During the Bumchu festival, thousands of pilgrims gather here to witness the sacred water ceremony, making it one of the most important religious events in Sikkim.`,
      audioFile: '/assets/audio/tashiding-narration.mp3',
      duration: 195 // 3 minutes 15 seconds
    }
  }

  const currentNarration = narrationData[monasteryId]

  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current
      
      const updateTime = () => setCurrentTime(audio.currentTime)
      const updateDuration = () => setDuration(audio.duration)
      
      audio.addEventListener('timeupdate', updateTime)
      audio.addEventListener('loadedmetadata', updateDuration)
      audio.addEventListener('ended', () => setIsPlaying(false))
      
      return () => {
        audio.removeEventListener('timeupdate', updateTime)
        audio.removeEventListener('loadedmetadata', updateDuration)
        audio.removeEventListener('ended', () => setIsPlaying(false))
      }
    }
  }, [])

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleSeek = (e) => {
    if (audioRef.current) {
      const rect = e.currentTarget.getBoundingClientRect()
      const percent = (e.clientX - rect.left) / rect.width
      audioRef.current.currentTime = percent * duration
    }
  }

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleEnterPrayerHall = () => {
    setShowGPSSimulation(false)
    setEnteredPrayerHall(true)
  }

  if (!currentNarration) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Narration not found</h1>
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to={`/tours/${monasteryId}`}
            className="inline-flex items-center text-amber-300 hover:text-amber-200 mb-4 font-bold transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to 360° Tour
          </Link>
          
          <h1 className="text-3xl font-serif font-black text-gradient mb-2 tracking-wide">
            Narrated Walkthrough
          </h1>
          <h2 className="text-xl text-slate-200 font-semibold">
            {currentNarration.name}
          </h2>
        </div>

        {/* GPS Simulation */}
        {showGPSSimulation && (
          <div className="glass-card mb-8 p-8 text-center">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-400/30">
              <svg className="w-8 h-8 text-amber-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gradient-secondary mb-2">
              GPS Simulation Active
            </h3>
            <p className="text-slate-200 mb-6 font-medium">
              You are approaching the monastery entrance. Click below to enter the prayer hall and begin the guided narration.
            </p>
            <button
              onClick={handleEnterPrayerHall}
              className="btn-primary"
            >
              Enter Prayer Hall
            </button>
          </div>
        )}

        {/* Narration Content */}
        {enteredPrayerHall && (
          <div className="space-y-8">
            {/* Audio Player */}
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gradient-secondary">
                  Audio Guide
                </h3>
                <div className="text-sm text-slate-300 font-medium">
                  {formatTime(currentTime)} / {formatTime(duration || currentNarration.duration)}
                </div>
              </div>

              {/* Audio Element */}
              <audio
                ref={audioRef}
                src={currentNarration.audioFile}
                onError={() => {
                  console.log('Audio file not found, using fallback duration')
                  setDuration(currentNarration.duration)
                }}
              />

              {/* Progress Bar */}
              <div 
                className="w-full bg-slate-700 rounded-full h-2 mb-4 cursor-pointer"
                onClick={handleSeek}
              >
                <div 
                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full transition-all duration-100"
                  style={{ width: `${(currentTime / (duration || currentNarration.duration)) * 100}%` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center space-x-4">
                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = Math.max(0, currentTime - 10)
                    }
                  }}
                  className="p-2 text-slate-300 hover:text-amber-300 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.445 14.832A1 1 0 0010 14v-2.798l5.445 3.63A1 1 0 0017 14V6a1 1 0 00-1.555-.832L10 8.798V6a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4z"/>
                  </svg>
                </button>

                <button
                  onClick={handlePlayPause}
                  className="p-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white rounded-full transition-all shadow-lg"
                >
                  {isPlaying ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"/>
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
                    </svg>
                  )}
                </button>

                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = Math.min(duration || currentNarration.duration, currentTime + 10)
                    }
                  }}
                  className="p-2 text-slate-300 hover:text-amber-300 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798l-5.445-3.63z"/>
                  </svg>
                </button>
              </div>

              <p className="text-center text-sm text-slate-400 mt-4 font-medium">
                Manual playback - Click play to begin narration
              </p>
            </div>

            {/* Narration Text */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-gradient-secondary mb-4">
                Narration Transcript
              </h3>
              <div className="prose prose-gray max-w-none">
                {currentNarration.text.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-4 text-slate-200 leading-relaxed font-medium">
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to={`/tours/${monasteryId}`}
                className="btn-secondary"
              >
                Return to 360° Tour
              </Link>
              <Link 
                to="/archives"
                className="btn-primary"
              >
                Explore Digital Archives
              </Link>
            </div>
          </div>
        )}

        {/* Offline Status */}
        {!isOnline && (
          <div className="fixed bottom-4 right-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-4 py-2 rounded-xl shadow-2xl backdrop-blur-sm">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
              </svg>
              <span className="text-sm font-bold">Playing from offline storage</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NarrationPage