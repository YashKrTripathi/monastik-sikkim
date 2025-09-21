# Demo Assets Setup

To run the complete demo, you'll need to add the following assets to the respective directories:

## 360° Images (`public/assets/360/`)
- `rumtek.jpg` - 360° panoramic image of Rumtek Monastery interior
- `pemayangtse.jpg` - 360° panoramic image of Pemayangtse Monastery
- `tashiding.jpg` - 360° panoramic image of Tashiding Monastery

## Audio Files (`public/assets/audio/`)
- `rumtek-narration.mp3` - Audio narration for Rumtek Monastery
- `pemayangtse-narration.mp3` - Audio narration for Pemayangtse Monastery  
- `tashiding-narration.mp3` - Audio narration for Tashiding Monastery

## Monastery Images (`public/assets/images/`)
- `rumtek-thumb.jpg` - Thumbnail image for Rumtek
- `pemayangtse-thumb.jpg` - Thumbnail image for Pemayangtse
- `tashiding-thumb.jpg` - Thumbnail image for Tashiding
- `rumtek-1.jpg`, `rumtek-2.jpg`, `rumtek-3.jpg` - Additional Rumtek images
- `pemayangtse-1.jpg`, `pemayangtse-2.jpg`, `pemayangtse-3.jpg` - Additional Pemayangtse images
- `tashiding-1.jpg`, `tashiding-2.jpg`, `tashiding-3.jpg` - Additional Tashiding images

## Archive Images (`public/assets/archives/`)
- `manuscript-1.jpg` - Ancient Tibetan manuscript
- `manuscript-2.jpg` - Lotus Sutra manuscript
- `mural-1.jpg` - Wheel of Life mural
- `mural-2.jpg` - Buddha Life Story mural
- `thangka-1.jpg` - Green Tara thangka
- `thangka-2.jpg` - Medicine Buddha thangka
- `artifact-1.jpg` - Prayer wheel collection
- `artifact-2.jpg` - Monastery foundation stone

## PWA Icons (`public/`)
- `icon-192.png` - 192x192 app icon
- `icon-512.png` - 512x512 app icon
- `vite.svg` - Vite logo (already included)

## Sample 360° Images
You can use equirectangular panoramic images from:
- Free sources: Unsplash, Pixabay (search for "monastery interior 360")
- Create using: Google Street View app, Ricoh Theta cameras
- AI generated: Midjourney, DALL-E with "360 degree monastery interior" prompts

## Sample Audio
- Record narrations using the provided text in `NarrationPage.jsx`
- Use text-to-speech services for quick prototyping
- Duration should match the specified times in the code

## Fallback Behavior
The application includes fallback SVG placeholders when images fail to load, so it will work without assets but with reduced visual appeal.