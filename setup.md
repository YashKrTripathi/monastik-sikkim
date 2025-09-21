# Monastik Sikkim - Setup Instructions

## Quick Start (If Node.js is installed)

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Open browser:**
Navigate to `http://localhost:3000`

## Manual Setup (If Node.js is not available)

Since Node.js wasn't detected on your system, you can still run this project by:

### Option 1: Install Node.js
1. Download Node.js from https://nodejs.org/
2. Install Node.js (includes npm)
3. Run the commands above

### Option 2: Use a Static Server
1. Build the project on another machine with Node.js
2. Copy the `dist` folder to your web server
3. Serve the static files

### Option 3: Use Online IDE
1. Upload the project to CodeSandbox, StackBlitz, or Replit
2. These platforms will automatically install dependencies
3. Run the project in the browser

## Project Features Demonstration

### 1. Home Page
- Hero banner with "Monastik Sikkim" branding
- Featured monastery cards with navigation
- Online/offline status indicator
- Responsive design with TailwindCSS

### 2. 360° Tours (`/tours`)
- A-Frame powered 360° monastery views
- Interactive hotspots with information popups
- Download content for offline viewing
- Navigation between different monasteries

### 3. Audio Narrations (`/narration/:monasteryId`)
- GPS simulation button "Enter Prayer Hall"
- Manual audio playback controls
- Narration transcript display
- Offline audio storage capability

### 4. Interactive Map (`/map`)
- Leaflet map with monastery markers
- Detailed monastery information sidebar
- Direct links to tours and bookings
- Responsive map interface

### 5. Digital Archives (`/archives`)
- Searchable grid of historical artifacts
- Category filtering (manuscripts, murals, thangkas, artifacts)
- Detailed item view modals
- Tag-based search functionality

### 6. Booking System (`/booking`)
- Multi-step booking form
- Monastery and accommodation selection
- Guest information collection
- Booking confirmation with ID generation

### 7. PWA Features
- Service worker for offline caching
- App manifest for mobile installation
- IndexedDB for content storage
- Download content packs functionality

## Technical Implementation

### Frontend Stack
- **React 18** with functional components and hooks
- **Vite** for fast development and building
- **TailwindCSS** for utility-first styling
- **React Router** for client-side routing

### 360° Implementation
- **A-Frame** for WebVR/360° scenes
- Interactive hotspots with click events
- Fallback handling for missing assets
- Responsive 360° viewer

### Map Integration
- **Leaflet** with OpenStreetMap tiles
- Custom monastery markers
- Interactive popups and sidebar
- Responsive map layout

### PWA Implementation
- Service worker registration in `main.jsx`
- Manifest file for app installation
- IndexedDB for offline content storage
- Online/offline status detection

### State Management
- React Context for offline functionality
- Local state management with hooks
- Form state handling for booking system

## File Structure Overview

```
monastik-sikkim/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── assets/                # Static assets (images, audio)
├── src/
│   ├── components/
│   │   └── Navbar.jsx         # Navigation component
│   ├── pages/
│   │   ├── HomePage.jsx       # Landing page
│   │   ├── TourPage.jsx       # 360° tours
│   │   ├── NarrationPage.jsx  # Audio guides
│   │   ├── MapPage.jsx        # Interactive map
│   │   ├── ArchivesPage.jsx   # Digital archives
│   │   └── BookingPage.jsx    # Accommodation booking
│   ├── context/
│   │   └── OfflineContext.jsx # PWA offline functionality
│   ├── firebase.js            # Firebase configuration
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # TailwindCSS styles
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # TailwindCSS configuration
└── README.md                  # Project documentation
```

## Browser Testing

The application has been designed to work across modern browsers:
- Chrome 60+ (recommended for A-Frame)
- Firefox 55+
- Safari 11+
- Edge 79+

## Performance Considerations

- Lazy loading of 360° images
- Service worker caching strategy
- Optimized TailwindCSS bundle
- Responsive image handling
- Efficient state management

## Deployment Options

1. **Static Hosting**: Netlify, Vercel, GitHub Pages
2. **Firebase Hosting**: With Firestore integration
3. **Traditional Web Server**: Apache, Nginx
4. **CDN**: CloudFlare, AWS CloudFront

The project is ready for deployment as a static site after running `npm run build`.