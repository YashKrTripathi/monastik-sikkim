# Monastik Sikkim - Smart India Hackathon PS 25061

A prototype website showcasing the sacred monasteries of Sikkim through immersive 360° tours, digital archives, and interactive experiences.

## 🏛️ Features

- **360° Virtual Tours**: Immersive monastery experiences with interactive hotspots using A-Frame
- **Audio Narrations**: Guided storytelling about monastery history and significance
- **Interactive Map**: Leaflet-powered map with monastery locations and details
- **Digital Archives**: Searchable collection of manuscripts, murals, thangkas, and artifacts
- **Accommodation Booking**: Simple booking system for monastery guest houses
- **PWA Support**: Offline functionality with service workers and IndexedDB storage

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS
- **360° Viewer**: A-Frame (WebVR/360)
- **Maps**: Leaflet with OpenStreetMap tiles
- **PWA**: Service Worker + Manifest + IndexedDB
- **Data**: Firebase (Firestore) or mock JSON
- **Routing**: React Router DOM

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd monastik-sikkim
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## 📱 PWA Features

The application includes Progressive Web App capabilities:

- **Offline Mode**: Download content packs for offline viewing
- **Service Worker**: Caches resources for offline access
- **App Manifest**: Installable on mobile devices
- **IndexedDB**: Local storage for 360° tours and narrations

## 🗺️ Project Structure

```
monastik-sikkim/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── assets/                # Static assets
├── src/
│   ├── components/            # Reusable components
│   ├── pages/                 # Page components
│   ├── context/               # React contexts
│   ├── firebase.js            # Firebase configuration
│   └── main.jsx               # App entry point
└── package.json
```

## 🏛️ Monasteries Featured

1. **Rumtek Monastery** - The largest monastery in Sikkim, seat of the Karmapa
2. **Pemayangtse Monastery** - One of the oldest monasteries, "Perfect Sublime Lotus"
3. **Tashiding Monastery** - Most sacred monastery believed to cleanse sins

## 🎯 User Flow

1. **Home Page** → Browse featured monasteries
2. **360° Tours** → Immersive virtual exploration with hotspots
3. **Audio Narrations** → GPS simulation + guided storytelling
4. **Interactive Map** → Explore monastery locations
5. **Digital Archives** → Browse historical artifacts
6. **Booking** → Reserve monastery accommodations

## 🔧 Configuration

### Firebase Setup (Optional)

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Firestore and Authentication
3. Update `src/firebase.js` with your configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
```

## 📦 Assets Required

Place the following assets in the `public/assets/` directory:

- `360/` - 360° monastery images
- `audio/` - Narration audio files
- `images/` - Monastery photos and thumbnails
- `archives/` - Historical artifacts and manuscripts

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 📄 License

This project is developed for Smart India Hackathon 2024 - Problem Statement 25061.

## 🤝 Contributing

This is a prototype developed for the hackathon. For improvements or suggestions, please create an issue or pull request.

## 📞 Support

For technical support or questions about the implementation, please refer to the documentation or create an issue in the repository.