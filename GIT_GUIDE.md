# 🎯 Git Version Control - Quick Reference Guide

## ✅ Git is Now Set Up!

Your Friday Premiere website is now under Git version control. Every change is tracked and you can revert to any previous version anytime!

---

## 📸 Creating Snapshots (Commits)

### Save Your Current Work
```bash
git add .
git commit -m "Your descriptive message here"
```

**Example commits:**
```bash
git commit -m "Added new video to About page"
git commit -m "Updated contact information"
git commit -m "Fixed navbar on mobile devices"
git commit -m "Added new portfolio project"
```

---

## 🔍 Checking Your Work

### See What Changed
```bash
git status
```
Shows which files you've modified

### View Your History
```bash
git log --oneline
```
Shows all your previous commits

### See Detailed Changes
```bash
git diff
```
Shows exactly what changed in your files

---

## ⏮️ Going Back in Time

### Undo Changes (Before Commit)
```bash
# Undo changes to a specific file
git checkout -- src/components/About.tsx

# Undo ALL changes
git checkout -- .
```

### View Old Versions
```bash
# List all commits
git log --oneline

# View a specific old version (copy the commit ID)
git show COMMIT_ID
```

### Restore to Previous Version
```bash
# Go back to a previous commit (CAREFUL!)
git log --oneline              # Find the commit you want
git reset --hard COMMIT_ID     # Reset to that commit
```

---

## 🌿 Working with Branches

### Create a Test Branch
```bash
# Create and switch to new branch
git checkout -b feature/new-design

# Work on your changes...
git add .
git commit -m "Testing new design"

# Switch back to main
git checkout main

# Delete test branch
git branch -d feature/new-design
```

---

## ☁️ Push to GitHub (Cloud Backup)

### First Time Setup
1. **Create a GitHub account** at https://github.com
2. **Create a new repository** (private recommended)
3. **Connect and push:**

```bash
git remote add origin https://github.com/YOUR_USERNAME/friday-premiere.git
git branch -M main
git push -u origin main
```

### After Initial Setup
```bash
# Push new changes to GitHub
git push
```

---

## 🆘 Emergency Recovery

### Accidentally Deleted Something?
```bash
# Restore specific file
git checkout HEAD -- path/to/file

# Restore everything to last commit
git reset --hard HEAD
```

### Want to See What You're About to Commit?
```bash
git diff --staged
```

---

## 📋 Daily Workflow

### Standard Work Session
```bash
# 1. Check status
git status

# 2. Make your changes in files...

# 3. Review what changed
git diff

# 4. Stage your changes
git add .

# 5. Commit with message
git commit -m "Brief description of what you changed"

# 6. (Optional) Push to GitHub
git push
```

---

## 🎯 Best Practices

### ✅ DO:
- Commit often (after each meaningful change)
- Write clear commit messages
- Review changes before committing
- Push to GitHub regularly

### ❌ DON'T:
- Commit broken code
- Use vague messages like "updates" or "changes"
- Wait too long between commits
- Forget to push to GitHub

---

## 📊 Useful Commands

```bash
# View all branches
git branch

# View commit history (pretty)
git log --oneline --graph --all

# See who changed what
git blame filename.tsx

# Search commit messages
git log --grep="search term"

# Count commits
git rev-list --count HEAD

# View file at specific commit
git show COMMIT_ID:path/to/file
```

---

## 🔐 Security Tips

### Files Already Tracked in Git:
- ✅ Source code (src/)
- ✅ Images (public/)
- ✅ Configuration files
- ✅ Documentation

### Files IGNORED (.gitignore):
- ❌ node_modules/ (dependencies)
- ❌ .env (secrets)
- ❌ dist/ (build output)
- ❌ Backup files

---

## 🎓 Learning Resources

- **Git Basics**: https://git-scm.com/docs
- **GitHub Guides**: https://guides.github.com
- **Interactive Tutorial**: https://learngitbranching.js.org

---

## 💡 Pro Tips

### Create Meaningful Commits
```bash
# Bad
git commit -m "updates"

# Good
git commit -m "Add video gallery to About page with 6 YouTube videos"
```

### Check Before You Commit
```bash
git status    # What's changed?
git diff      # What exactly changed?
git add .     # Stage everything
git status    # Double check
git commit -m "Your message"
```

### Quick Commit Alias (Optional)
```bash
# Add to ~/.bashrc or ~/.zshrc
alias gac="git add . && git commit -m"

# Then you can use:
gac "Updated navbar styling"
```

---

## 🚀 Quick Actions

### Today's Changes
```bash
git log --since="midnight" --oneline
```

### This Week's Activity
```bash
git log --since="1 week ago" --oneline
```

### Undo Last Commit (Keep Changes)
```bash
git reset --soft HEAD~1
```

### Create Backup Branch
```bash
git branch backup-$(date +%Y%m%d)
```

---

**🎬 Your Friday Premiere site is now fully version controlled!**

Every change is tracked. Every version is saved. You can never lose your work again! 🛡️
