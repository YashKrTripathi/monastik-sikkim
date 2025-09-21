import { createContext, useContext, useState, useEffect } from 'react'

const OfflineContext = createContext()

export const useOffline = () => {
  const context = useContext(OfflineContext)
  if (!context) {
    throw new Error('useOffline must be used within an OfflineProvider')
  }
  return context
}

export const OfflineProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [downloadedContent, setDownloadedContent] = useState(new Set())
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Load downloaded content from IndexedDB
    loadDownloadedContent()

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const loadDownloadedContent = async () => {
    try {
      const db = await openDB()
      const transaction = db.transaction(['content'], 'readonly')
      const store = transaction.objectStore('content')
      const request = store.getAllKeys()
      
      request.onsuccess = () => {
        setDownloadedContent(new Set(request.result))
      }
    } catch (error) {
      console.error('Error loading downloaded content:', error)
    }
  }

  const openDB = () => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('MonastikSikkim', 1)
      
      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
      
      request.onupgradeneeded = (event) => {
        const db = event.target.result
        if (!db.objectStoreNames.contains('content')) {
          db.createObjectStore('content', { keyPath: 'id' })
        }
      }
    })
  }

  const downloadContentPack = async (monasteryId) => {
    setIsDownloading(true)
    try {
      const db = await openDB()
      const transaction = db.transaction(['content'], 'readwrite')
      const store = transaction.objectStore('content')

      // Mock content pack data
      const contentPack = {
        id: monasteryId,
        name: getMonasteryName(monasteryId),
        tour360: `/assets/360/${monasteryId}.jpg`,
        narration: {
          text: `Welcome to ${getMonasteryName(monasteryId)}. This sacred monastery has been a center of Buddhist learning for centuries...`,
          audio: `/assets/audio/${monasteryId}-narration.mp3`
        },
        images: [
          `/assets/images/${monasteryId}-1.jpg`,
          `/assets/images/${monasteryId}-2.jpg`,
          `/assets/images/${monasteryId}-3.jpg`
        ],
        downloadedAt: new Date().toISOString()
      }

      await new Promise((resolve, reject) => {
        const request = store.put(contentPack)
        request.onsuccess = () => resolve()
        request.onerror = () => reject(request.error)
      })

      setDownloadedContent(prev => new Set([...prev, monasteryId]))
      
    } catch (error) {
      console.error('Error downloading content pack:', error)
    } finally {
      setIsDownloading(false)
    }
  }

  const getMonasteryName = (id) => {
    const names = {
      'rumtek': 'Rumtek Monastery',
      'pemayangtse': 'Pemayangtse Monastery',
      'tashiding': 'Tashiding Monastery'
    }
    return names[id] || 'Unknown Monastery'
  }

  const getOfflineContent = async (monasteryId) => {
    try {
      const db = await openDB()
      const transaction = db.transaction(['content'], 'readonly')
      const store = transaction.objectStore('content')
      
      return new Promise((resolve, reject) => {
        const request = store.get(monasteryId)
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)
      })
    } catch (error) {
      console.error('Error getting offline content:', error)
      return null
    }
  }

  const value = {
    isOnline,
    downloadedContent,
    isDownloading,
    downloadContentPack,
    getOfflineContent
  }

  return (
    <OfflineContext.Provider value={value}>
      {children}
    </OfflineContext.Provider>
  )
}