# 🛡️ Friday Premiere - Complete Backup Guide

## Quick Backup (Recommended)

### Method 1: Automated Script (Fastest)
```bash
./create-backup.sh
```
This creates a timestamped backup folder and ZIP file.

### Method 2: Manual Download
Download these essential files and folders:

**📁 Critical Folders:**
- `src/` - All your components, pages, and code
- `public/` - All images (logo, photos, etc.)
- `generated/` - Webflow fonts and CSS

**📄 Configuration Files:**
- `package.json` - Dependencies
- `astro.config.mjs` - Astro configuration
- `tsconfig.json` - TypeScript settings
- `components.json` - shadCN UI config
- `wrangler.jsonc` - Cloudflare config
- `webflow.json` - Webflow settings

## What's Included in Your Backup

### Source Code (`src/`)
- ✅ All React components (Hero, Navbar, About, etc.)
- ✅ All Astro pages (index, about, movies)
- ✅ All UI components (shadCN)
- ✅ Layouts and styles

### Images (`public/`)
- ✅ logo.png
- ✅ major-ashok-kaul.png
- ✅ vision.jpg
- ✅ philosophy-discipline.gif
- ✅ philosophy-cinema.jpg
- ✅ philosophy-nation.jpg
- ✅ about-hero-bg.jpg

### Generated Files
- ✅ Webflow fonts (fonts.css)
- ✅ Webflow design system (webflow.css)

## How to Restore from Backup

### Option 1: Full Restore
```bash
# Extract the backup
unzip backup_YYYYMMDD_HHMMSS.zip
cd backup_YYYYMMDD_HHMMSS

# Install dependencies
npm install

# Start development
npm run dev
```

### Option 2: Selective Restore
Copy specific files back to your project:
```bash
# Restore a single component
cp backup_*/src/components/About.tsx src/components/

# Restore all images
cp -r backup_*/public/* public/

# Restore all components
cp -r backup_*/src/components/* src/components/
```

## Git Version Control (Best Practice)

Initialize Git for automatic version history:
```bash
git init
git add .
git commit -m "Initial commit - Friday Premiere website"
```

Create periodic snapshots:
```bash
git add .
git commit -m "Updated About page with video gallery"
```

## Cloud Backup Options

### GitHub (Free & Recommended)
```bash
# Create a private repository on GitHub, then:
git init
git add .
git commit -m "Friday Premiere backup"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/friday-premiere-backup.git
git push -u origin main
```

### Manual Cloud Storage
Upload the ZIP file to:
- Google Drive
- Dropbox
- OneDrive
- iCloud Drive

## Emergency Recovery

If something breaks, you can quickly restore:
```bash
# Stop development server (Ctrl+C)
# Restore from backup
cp -r backup_LATEST/src/* src/
npm run dev
```

## Backup Schedule Recommendation

- 📅 **Daily**: Before major changes
- 📅 **Weekly**: Automatic scheduled backup
- 📅 **Before Updates**: Always backup before package updates

## What's NOT Backed Up

- ❌ `node_modules/` - Can be reinstalled with `npm install`
- ❌ `.astro/` - Build cache (regenerated automatically)
- ❌ `dist/` - Production build (regenerated with `npm run build`)

These are excluded to keep backup size small and fast.

---

## Quick Commands Reference

```bash
# Create backup
./create-backup.sh

# List all backups
ls -lh backup_*.zip

# Extract specific backup
unzip backup_20260103_160721.zip

# Delete old backups (keep last 5)
ls -t backup_*.zip | tail -n +6 | xargs rm

# View backup contents without extracting
unzip -l backup_20260103_160721.zip
```

---

**✨ Pro Tip:** Set up Git version control for automatic history tracking and the ability to revert any file to any previous state!
