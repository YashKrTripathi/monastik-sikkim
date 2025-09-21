import { useState } from 'react'

const BookingPage = () => {
  const [selectedMonastery, setSelectedMonastery] = useState('')
  const [selectedAccommodation, setSelectedAccommodation] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [guestDetails, setGuestDetails] = useState({
    name: '',
    email: '',
    phone: '',
    nationality: '',
    specialRequests: ''
  })
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [bookingId, setBookingId] = useState('')

  const monasteries = {
    'rumtek': {
      name: 'Rumtek Monastery',
      accommodations: [
        {
          id: 'guest-house',
          name: 'Monastery Guest House',
          description: 'Simple rooms with basic amenities, shared bathrooms',
          price: 800,
          capacity: 2,
          amenities: ['Shared Bathroom', 'Vegetarian Meals', 'Prayer Hall Access']
        },
        {
          id: 'meditation-retreat',
          name: 'Meditation Retreat Room',
          description: 'Private room for meditation practitioners',
          price: 1200,
          capacity: 1,
          amenities: ['Private Bathroom', 'Meditation Cushions', 'Quiet Zone', 'Vegetarian Meals']
        }
      ]
    },
    'pemayangtse': {
      name: 'Pemayangtse Monastery',
      accommodations: [
        {
          id: 'pilgrim-lodge',
          name: 'Pilgrim Lodge',
          description: 'Traditional accommodation for pilgrims and visitors',
          price: 600,
          capacity: 4,
          amenities: ['Shared Bathroom', 'Mountain Views', 'Vegetarian Meals']
        },
        {
          id: 'heritage-room',
          name: 'Heritage Room',
          description: 'Restored traditional room with modern comforts',
          price: 1500,
          capacity: 2,
          amenities: ['Private Bathroom', 'Traditional Decor', 'Kanchenjunga Views', 'Vegetarian Meals']
        }
      ]
    },
    'tashiding': {
      name: 'Tashiding Monastery',
      accommodations: [
        {
          id: 'dharma-hall',
          name: 'Dharma Hall Dormitory',
          description: 'Shared accommodation in the monastery complex',
          price: 400,
          capacity: 6,
          amenities: ['Shared Facilities', 'Community Kitchen', 'Prayer Sessions']
        },
        {
          id: 'retreat-cottage',
          name: 'Retreat Cottage',
          description: 'Secluded cottage for spiritual retreat',
          price: 1000,
          capacity: 2,
          amenities: ['Private Bathroom', 'Kitchenette', 'Garden Access', 'Meditation Space']
        }
      ]
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Generate booking ID
    const newBookingId = 'MS' + Date.now().toString().slice(-6)
    setBookingId(newBookingId)
    
    // Simulate booking confirmation
    setTimeout(() => {
      setBookingConfirmed(true)
    }, 1000)
  }

  const calculateTotal = () => {
    if (!selectedMonastery || !selectedAccommodation || !checkIn || !checkOut) return 0
    
    const accommodation = monasteries[selectedMonastery]?.accommodations.find(
      acc => acc.id === selectedAccommodation
    )
    
    if (!accommodation) return 0
    
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24))
    
    return accommodation.price * nights
  }

  const selectedAccommodationData = selectedMonastery && selectedAccommodation 
    ? monasteries[selectedMonastery]?.accommodations.find(acc => acc.id === selectedAccommodation)
    : null

  if (bookingConfirmed) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="glass-card p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
            </div>
            <h2 className="text-2xl font-serif font-black text-gradient mb-2 tracking-wide">
              Booking Confirmed!
            </h2>
            <p className="text-slate-200 mb-4 font-medium">
              Your accommodation has been successfully booked.
            </p>
            <div className="bg-slate-800/50 rounded-lg p-4 mb-6 border border-amber-400/20">
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Booking ID:</span>
                  <span className="font-mono text-white">{bookingId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Monastery:</span>
                  <span className="text-white font-medium">{monasteries[selectedMonastery]?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Accommodation:</span>
                  <span className="text-white font-medium">{selectedAccommodationData?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Check-in:</span>
                  <span className="text-white font-medium">{new Date(checkIn).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Check-out:</span>
                  <span className="text-white font-medium">{new Date(checkOut).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-amber-400/30">
                  <span className="text-amber-300">Total:</span>
                  <span className="text-white">₹{calculateTotal()}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-300 mb-6 font-medium">
              A confirmation email has been sent to {guestDetails.email}. 
              Please arrive at the monastery by 3 PM on your check-in date.
            </p>
            <button
              onClick={() => {
                setBookingConfirmed(false)
                setSelectedMonastery('')
                setSelectedAccommodation('')
                setCheckIn('')
                setCheckOut('')
                setGuests(1)
                setGuestDetails({
                  name: '',
                  email: '',
                  phone: '',
                  nationality: '',
                  specialRequests: ''
                })
              }}
              className="btn-primary w-full"
            >
              Make Another Booking
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="glass-card mx-4 mt-4 border-amber-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-serif font-black text-gradient mb-2 tracking-wide">
            Accommodation & Travel Booking
          </h1>
          <p className="text-slate-200 font-semibold">
            Book your stay at monastery guest houses and experience authentic monastic life
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Monastery Selection */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-serif font-black text-gradient mb-4 tracking-wide">
              Select Monastery
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(monasteries).map(([id, monastery]) => (
                <label
                  key={id}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                    selectedMonastery === id
                      ? 'border-amber-400 bg-amber-500/20 backdrop-blur-sm'
                      : 'border-amber-400/30 hover:border-amber-400/60 hover:bg-slate-800/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="monastery"
                    value={id}
                    checked={selectedMonastery === id}
                    onChange={(e) => {
                      setSelectedMonastery(e.target.value)
                      setSelectedAccommodation('')
                    }}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h3 className="font-bold text-gradient-secondary mb-1">
                      {monastery.name}
                    </h3>
                    <p className="text-sm text-slate-300 font-medium">
                      {monastery.accommodations.length} accommodation options
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Accommodation Selection */}
          {selectedMonastery && (
            <div className="glass-card p-6">
              <h2 className="text-xl font-serif font-black text-gradient mb-4 tracking-wide">
                Choose Accommodation
              </h2>
              <div className="space-y-4">
                {monasteries[selectedMonastery].accommodations.map((accommodation) => (
                  <label
                    key={accommodation.id}
                    className={`block p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                      selectedAccommodation === accommodation.id
                        ? 'border-amber-400 bg-amber-500/20 backdrop-blur-sm'
                        : 'border-amber-400/30 hover:border-amber-400/60 hover:bg-slate-800/20'
                    }`}
                  >
                    <input
                      type="radio"
                      name="accommodation"
                      value={accommodation.id}
                      checked={selectedAccommodation === accommodation.id}
                      onChange={(e) => setSelectedAccommodation(e.target.value)}
                      className="sr-only"
                    />
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-bold text-gradient-secondary mb-1">
                          {accommodation.name}
                        </h3>
                        <p className="text-slate-200 mb-2 font-medium">
                          {accommodation.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {accommodation.amenities.map((amenity) => (
                            <span
                              key={amenity}
                              className="bg-slate-800/50 text-slate-300 px-2 py-1 rounded-lg text-xs font-medium border border-amber-400/20"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-2xl font-bold text-gradient">
                          ₹{accommodation.price}
                        </div>
                        <div className="text-sm text-slate-300 font-medium">per night</div>
                        <div className="text-sm text-slate-300 font-medium">
                          Up to {accommodation.capacity} guests
                        </div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Dates and Guests */}
          {selectedAccommodation && (
            <div className="glass-card p-6">
              <h2 className="text-xl font-serif font-black text-gradient mb-4 tracking-wide">
                Booking Details
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    min={checkIn || new Date().toISOString().split('T')[0]}
                    required
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                  >
                    {Array.from({ length: selectedAccommodationData?.capacity || 1 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} Guest{i > 0 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Guest Details */}
          {checkIn && checkOut && (
            <div className="glass-card p-6">
              <h2 className="text-xl font-serif font-black text-gradient mb-4 tracking-wide">
                Guest Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={guestDetails.name}
                    onChange={(e) => setGuestDetails({...guestDetails, name: e.target.value})}
                    required
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white placeholder-slate-400 focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={guestDetails.email}
                    onChange={(e) => setGuestDetails({...guestDetails, email: e.target.value})}
                    required
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white placeholder-slate-400 focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={guestDetails.phone}
                    onChange={(e) => setGuestDetails({...guestDetails, phone: e.target.value})}
                    required
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white placeholder-slate-400 focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Nationality
                  </label>
                  <input
                    type="text"
                    value={guestDetails.nationality}
                    onChange={(e) => setGuestDetails({...guestDetails, nationality: e.target.value})}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white placeholder-slate-400 focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-amber-300 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    value={guestDetails.specialRequests}
                    onChange={(e) => setGuestDetails({...guestDetails, specialRequests: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-amber-400/30 rounded-xl text-white placeholder-slate-400 focus:ring-amber-500 focus:border-amber-500 backdrop-blur-sm font-medium"
                    placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Booking Summary */}
          {calculateTotal() > 0 && (
            <div className="glass-card p-6">
              <h2 className="text-xl font-serif font-black text-gradient mb-4 tracking-wide">
                Booking Summary
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Monastery:</span>
                  <span className="text-slate-200 font-medium">{monasteries[selectedMonastery]?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Accommodation:</span>
                  <span className="text-slate-200 font-medium">{selectedAccommodationData?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Check-in:</span>
                  <span className="text-slate-200 font-medium">{new Date(checkIn).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Check-out:</span>
                  <span className="text-slate-200 font-medium">{new Date(checkOut).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Nights:</span>
                  <span className="text-slate-200 font-medium">{Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-amber-300">Guests:</span>
                  <span className="text-slate-200 font-medium">{guests}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-amber-400/30">
                  <span className="text-gradient">Total Amount:</span>
                  <span className="text-gradient">₹{calculateTotal()}</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-xl border border-amber-400/30 backdrop-blur-sm">
                <h3 className="font-bold text-amber-300 mb-2">Important Information</h3>
                <ul className="text-sm text-slate-200 space-y-1 font-medium">
                  <li>• Check-in time: 2:00 PM - 6:00 PM</li>
                  <li>• Check-out time: 8:00 AM - 11:00 AM</li>
                  <li>• All meals are vegetarian and included in the price</li>
                  <li>• Guests are expected to participate in morning prayers (optional)</li>
                  <li>• Alcohol and non-vegetarian food are strictly prohibited</li>
                  <li>• Cancellation allowed up to 48 hours before check-in</li>
                </ul>
              </div>

              <button
                type="submit"
                disabled={!guestDetails.name || !guestDetails.email || !guestDetails.phone}
                className="w-full btn-primary mt-6 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Confirm Booking - ₹{calculateTotal()}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default BookingPage