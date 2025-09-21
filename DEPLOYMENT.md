# 🚀 Deployment Guide - Monastik Sikkim

## 📋 Prerequisites

Before deploying to GitHub, make sure you have:
- Git installed on your computer
- A GitHub account
- Node.js and npm installed

## 🔧 Step-by-Step Deployment Instructions

### 1. Initialize Git Repository

Open your terminal/command prompt in the `monastik-sikkim` folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Monastik Sikkim website"
```

### 2. Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it: `monastik-sikkim`
5. Make it **Public** (required for free GitHub Pages)
6. **Don't** initialize with README (we already have one)
7. Click "Create repository"

### 3. Connect Local Repository to GitHub

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/monastik-sikkim.git
git branch -M main
git push -u origin main
```

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "GitHub Actions"
5. The deployment will start automatically!

### 5. Install gh-pages Package (Alternative Method)

If you prefer manual deployment:

```bash
npm install --save-dev gh-pages
```

Then deploy manually:

```bash
npm run deploy
```

## 🌐 Your Website URLs

After deployment, your website will be available at:
- **Main URL**: `https://YOUR_USERNAME.github.io/monastik-sikkim/`
- **Custom Domain** (optional): You can set up a custom domain in repository settings

## 🔄 Updating Your Website

To update your website after making changes:

```bash
git add .
git commit -m "Update: describe your changes"
git push origin main
```

The GitHub Action will automatically rebuild and deploy your site!

## 📁 Repository Structure

```
monastik-sikkim/
├── .github/workflows/
│   └── deploy.yml          # Automatic deployment workflow
├── public/
│   ├── assets/
│   │   ├── images/         # Your monastery images
│   │   ├── 360/           # 360° panoramic images
│   │   ├── audio/         # Audio narration files
│   │   └── archives/      # Historical artifacts
│   ├── manifest.json      # PWA manifest
│   └── sw.js             # Service worker
├── src/                   # React source code
├── .gitignore            # Git ignore file
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md             # Project documentation
```

## 🎯 Deployment Features

✅ **Automatic Deployment** - Deploys on every push to main branch
✅ **GitHub Actions** - Uses modern CI/CD pipeline
✅ **Optimized Build** - Vite optimizes for production
✅ **PWA Support** - Service worker and manifest included
✅ **Asset Optimization** - Images and code are optimized

## 🔧 Troubleshooting

### Common Issues:

**1. 404 Error on GitHub Pages**
- Make sure the repository is public
- Check that GitHub Pages is enabled in settings
- Verify the base URL in `vite.config.js`

**2. Images Not Loading**
- Ensure images are in the correct `public/assets/` folders
- Check image file names match exactly (case-sensitive)
- Verify image formats are supported (jpg, png, webp)

**3. Build Fails**
- Check that all dependencies are installed: `npm install`
- Verify Node.js version is 16 or higher
- Check for any syntax errors in the code

### Manual Build Test

Test your build locally before deploying:

```bash
npm run build
npm run preview
```

## 🎨 Customization for Your Domain

If you want to use a custom domain:

1. Add a `CNAME` file to the `public/` folder with your domain
2. Update the `base` in `vite.config.js` to `'/'`
3. Configure your domain's DNS to point to GitHub Pages

## 📞 Support

If you encounter issues:
1. Check the GitHub Actions tab for build logs
2. Verify all files are committed and pushed
3. Ensure your repository is public
4. Check GitHub Pages settings

## 🎉 Success!

Once deployed, your beautiful Monastik Sikkim website will be live and accessible to the world, showcasing the sacred monasteries of Sikkim with:

- ❄️ Magical snowfall animations
- 🏛️ 360° virtual monastery tours
- 🎧 Sacred audio narrations
- 🗺️ Interactive monastery maps
- 📚 Digital archives
- 🏨 Accommodation booking system
- 📱 PWA offline capabilities

Share your website URL with others to let them experience the spiritual journey through Sikkim's monasteries!