# Push Friday Premiere to GitHub - Instructions

## Step 1: Create GitHub Repository
1. Go to: https://github.com/new
2. Name: fridaypremiereapp (or your preferred name)
3. Make it Public or Private
4. DO NOT initialize with README
5. Click "Create repository"

## Step 2: Push from Your Local Machine

### If you're working locally already:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/fridaypremiereapp.git
git push -u origin main
```

### If you need to download from sandbox first:
1. Download all files from this sandbox
2. Navigate to the folder:
```bash
cd /path/to/friday-premiere
git init
git add .
git commit -m "Initial commit - Friday Premiere website"
git remote add origin https://github.com/YOUR_USERNAME/fridaypremiereapp.git
git push -u origin main
```

## Step 3: Enter Credentials When Prompted
- Username: YOUR_GITHUB_USERNAME
- Password: YOUR_PERSONAL_ACCESS_TOKEN

✅ Done! Your website is now on GitHub!
