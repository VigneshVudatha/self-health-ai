# Quick Deployment Guide - SelfHealth AI

## 🚀 Push to GitHub in 5 Minutes

### Prerequisites
- GitHub account created
- Git installed on your computer

### Quick Steps

```bash
# 1. Navigate to project
cd c:\Users\ADMIN\Documents\test2

# 2. Initialize repository
git init

# 3. Add all files
git add .

# 4. Create initial commit
git commit -m "Initial commit: SelfHealth AI"

# 5. Add remote (replace USERNAME)
git remote add origin https://github.com/USERNAME/selfhealth-ai.git

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

## 📝 After Each Update

```bash
git add .
git commit -m "Your change description"
git push
```

## 🌐 Go Live with GitHub Pages

1. Go to repository Settings
2. Scroll to "Pages"
3. Select "main" branch as source
4. Save
5. Your site lives at: `https://USERNAME.github.io/selfhealth-ai`

## 📚 Useful Commands

| Command | Purpose |
|---------|---------|
| `git status` | See what changed |
| `git log` | View commit history |
| `git diff` | See exact changes |
| `git pull` | Download latest changes |
| `git push` | Upload your changes |

## ❌ Undo Last Commit (Before Push)

```bash
git reset HEAD~1
```

## 🔑 SSH Key Setup (Recommended)

1. Generate key: `ssh-keygen -t ed25519 -C "your_email@example.com"`
2. Add to GitHub: Settings → SSH Keys
3. Test: `ssh -T git@github.com`

## 💡 Tips

- Use meaningful commit messages
- Commit small, focused changes
- Push regularly
- Keep README.md updated

---

For detailed info, see README.md
