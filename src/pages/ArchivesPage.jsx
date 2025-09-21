import { useState, useMemo } from 'react'

const ArchivesPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedItem, setSelectedItem] = useState(null)

  const archiveItems = [
    {
      id: 1,
      title: 'Ancient Tibetan Manuscript',
      category: 'manuscripts',
      monastery: 'Rumtek',
      description: 'A 15th-century Buddhist text written in gold ink on dark blue paper',
      tags: ['tibetan', 'buddhist', 'gold-ink', 'ancient'],
      image: '/assets/images/Rumtek_Monastery.webp',
      year: '15th Century'
    },
    {
      id: 2,
      title: 'Wheel of Life Mural',
      category: 'murals',
      monastery: 'Pemayangtse',
      description: 'Intricate wall painting depicting the Buddhist concept of samsara',
      tags: ['mural', 'wheel-of-life', 'samsara', 'colorful'],
      image: '/assets/images/Pemayangtse Monastery.jpeg',
      year: '18th Century'
    },
    {
      id: 3,
      title: 'Prayer Wheel Collection',
      category: 'artifacts',
      monastery: 'Tashiding',
      description: 'Set of ornate prayer wheels with mantras inscribed in Sanskrit',
      tags: ['prayer-wheel', 'sanskrit', 'mantras', 'copper'],
      image: '/assets/images/Tashiding Monastery.jpg',
      year: '17th Century'
    },
    {
      id: 4,
      title: 'Thangka of Green Tara',
      category: 'thangkas',
      monastery: 'Rumtek',
      description: 'Beautiful silk painting of the Buddhist deity Green Tara',
      tags: ['thangka', 'green-tara', 'silk', 'deity'],
      image: '/assets/images/Rumtek_Monastery.webp',
      year: '19th Century'
    },
    {
      id: 5,
      title: 'Monastery Foundation Stone',
      category: 'artifacts',
      monastery: 'Pemayangtse',
      description: 'Original foundation stone with inscriptions from monastery construction',
      tags: ['foundation', 'stone', 'inscriptions', 'historical'],
      image: '/assets/images/Pemayangtse Monastery.jpeg',
      year: '1705'
    },
    {
      id: 6,
      title: 'Lotus Sutra Manuscript',
      category: 'manuscripts',
      monastery: 'Tashiding',
      description: 'Hand-copied version of the famous Lotus Sutra in Tibetan script',
      tags: ['lotus-sutra', 'tibetan-script', 'handwritten', 'sacred'],
      image: '/assets/images/Tashiding Monastery.jpg',
      year: '16th Century'
    },
    {
      id: 7,
      title: 'Buddha Life Story Mural',
      category: 'murals',
      monastery: 'Rumtek',
      description: 'Series of murals depicting the life of Buddha from birth to enlightenment',
      tags: ['buddha', 'life-story', 'enlightenment', 'narrative'],
      image: '/assets/images/Rumtek_Monastery.webp',
      year: '20th Century'
    },
    {
      id: 8,
      title: 'Medicine Buddha Thangka',
      category: 'thangkas',
      monastery: 'Pemayangtse',
      description: 'Healing-focused thangka featuring the Medicine Buddha in deep blue',
      tags: ['medicine-buddha', 'healing', 'blue', 'therapeutic'],
      image: '/assets/images/Pemayangtse Monastery.jpeg',
      year: '18th Century'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Items', count: archiveItems.length },
    { id: 'manuscripts', name: 'Manuscripts', count: archiveItems.filter(item => item.category === 'manuscripts').length },
    { id: 'murals', name: 'Murals', count: archiveItems.filter(item => item.category === 'murals').length },
    { id: 'thangkas', name: 'Thangkas', count: archiveItems.filter(item => item.category === 'thangkas').length },
    { id: 'artifacts', name: 'Artifacts', count: archiveItems.filter(item => item.category === 'artifacts').length }
  ]

  const filteredItems = useMemo(() => {
    return archiveItems.filter(item => {
      const matchesSearch = searchTerm === '' || 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.monastery.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
      
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

  const getCategoryIcon = (category) => {
    const icons = {
      manuscripts: '📜',
      murals: '🎨',
      thangkas: '🖼️',
      artifacts: '🏺'
    }
    return icons[category] || '📚'
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="glass-card mx-4 mt-4 border-amber-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-serif font-black text-gradient mb-2 tracking-wide">
            Digital Archives
          </h1>
          <p className="text-slate-200 font-semibold">
            Explore the rich collection of manuscripts, murals, thangkas, and artifacts from Sikkim's monasteries
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by title, description, tags, or monastery..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white placeholder-slate-400 focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg'
                    : 'bg-slate-800/50 text-slate-200 hover:bg-slate-700/60 border border-amber-400/30 backdrop-blur-sm'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-slate-200 font-semibold">
            Showing {filteredItems.length} of {archiveItems.length} items
          </p>
        </div>

        {/* Archive Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="monastery-card cursor-pointer"
            >
              <div className="h-48 bg-slate-800 overflow-hidden rounded-t-3xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  onError={(e) => {
                    e.target.src = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI0NSUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZmlsbD0iI2FhYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPiR7getCategoryIcon(item.category)}</text><text x="50%" y="60%" font-family="Arial" font-size="14" fill="#aaa" text-anchor="middle" dy=".3em">${item.category}</text></svg>`
                  }}
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-2 py-1 rounded-lg backdrop-blur-sm">
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{item.year}</span>
                </div>
                <h3 className="font-bold text-gradient-secondary mb-1 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 mb-2 line-clamp-2 font-medium">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">{item.monastery} Monastery</span>
                  <span className="text-amber-300 text-sm font-bold">View Details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-slate-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-bold text-gradient-secondary mb-2">No items found</h3>
            <p className="text-slate-300 font-medium">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-serif font-black text-gradient mb-2 tracking-wide">
                    {selectedItem.title}
                  </h2>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="bg-amber-500/20 text-amber-300 px-2 py-1 rounded-lg font-bold backdrop-blur-sm">
                      {selectedItem.category}
                    </span>
                    <span className="text-slate-200 font-medium">{selectedItem.monastery} Monastery</span>
                    <span className="text-slate-300 font-medium">{selectedItem.year}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-64 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI0NSUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIzNiIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPiR7getCategoryIcon(selectedItem.category)}</text><text x="50%" y="60%" font-family="Arial" font-size="16" fill="#999" text-anchor="middle" dy=".3em">${selectedItem.title}</text></svg>`
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gradient-secondary mb-3">Description</h3>
                  <p className="text-slate-200 mb-4 font-medium leading-relaxed">{selectedItem.description}</p>
                  
                  <h3 className="text-lg font-bold text-gradient-secondary mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-slate-800/50 text-slate-300 px-2 py-1 rounded-lg text-sm font-medium border border-amber-400/20"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="font-bold text-amber-300">Category:</span>
                      <span className="text-slate-200 capitalize font-medium">{selectedItem.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-amber-300">Monastery:</span>
                      <span className="text-slate-200 font-medium">{selectedItem.monastery}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold text-amber-300">Period:</span>
                      <span className="text-slate-200 font-medium">{selectedItem.year}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t flex justify-end">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ArchivesPage