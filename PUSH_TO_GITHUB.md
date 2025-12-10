# Push SelfHealth AI to GitHub - Complete Guide

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **"+"** (top right) → **"New repository"**
3. Enter details:
   - Repository name: `selfhealth-ai`
   - Description: `AI-powered symptom analysis and health guidance platform`
   - Visibility: **Public** (or Private if you prefer)
4. Click **"Create repository"**
5. Copy the repository URL (looks like: `https://github.com/YOUR_USERNAME/selfhealth-ai.git`)

## Step 2: Open Command Prompt/Terminal

**Windows:**
- Press `Win + R`
- Type `cmd` and press Enter

**Mac/Linux:**
- Open Terminal app

## Step 3: Navigate to Your Project

```bash
cd c:\Users\ADMIN\Documents\test2
```

## Step 4: Initialize Git Repository

```bash
git init
```

## Step 5: Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"
```

## Step 6: Add All Files

```bash
git add .
```

To verify files are staged:
```bash
git status
```

## Step 7: Create Initial Commit

```bash
git commit -m "Initial commit: SelfHealth AI platform with symptom analysis"
```

## Step 8: Add Remote Repository

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/selfhealth-ai.git
```

## Step 9: Rename Branch to Main (If Needed)

```bash
git branch -M main
```

## Step 10: Push to GitHub

```bash
git push -u origin main
```

**First time push may ask for credentials:**
- Enter your GitHub username
- For password, use your **Personal Access Token** (see troubleshooting below)

## ✅ Verify Success

1. Go to your GitHub repository URL
2. Refresh the page
3. You should see all your files:
   - index.html
   - styles.css
   - script.js
   - README.md
   - .gitignore
   - DEPLOYMENT.md

## 🔄 Future Updates

After making changes to your files:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

## 🌐 Deploy to GitHub Pages (Optional)

Make your site live for free:

1. Go to your GitHub repo
2. Click **Settings** (top menu)
3. Scroll left sidebar → Click **Pages**
4. Under "Source", select **main** branch
5. Click **Save**
6. Wait 2-3 minutes
7. Your site is live at: `https://YOUR_USERNAME.github.io/selfhealth-ai`

## ❌ Troubleshooting

### Error: "fatal: not a git repository"
```bash
# Make sure you're in the correct directory
cd c:\Users\ADMIN\Documents\test2
git init
```

### Error: "fatal: could not read Username"
Configure git first:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"
```

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/selfhealth-ai.git
```

### Authentication Error (Password)
GitHub no longer accepts passwords. Use Personal Access Token:

1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Click **Generate new token**
3. Give it a name like "git-push"
4. Select scopes: `repo` and `workflow`
5. Click **Generate token**
6. Copy the token
7. When git asks for password, paste the token instead
8. Save the token somewhere safe

### Error: "Updates were rejected because the remote contains work"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

## 📋 Complete Command Sequence (Copy & Paste)

If you're starting fresh, run these commands one by one:

```bash
# Navigate to project
cd c:\Users\ADMIN\Documents\test2

# Initialize git
git init

# Configure git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"

# Add files
git add .

# Commit
git commit -m "Initial commit: SelfHealth AI platform"

# Add remote (replace USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/selfhealth-ai.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## 📚 Common Git Commands

| Command | What it does |
|---------|-------------|
| `git status` | Show what files changed |
| `git log` | Show commit history |
| `git diff` | Show exact changes made |
| `git pull` | Download latest changes |
| `git push` | Upload your changes |
| `git branch` | List/create branches |

## 💡 Best Practices

✅ Commit frequently with meaningful messages
✅ Push regularly to backup your code
✅ Use GitHub Pages to showcase your project
✅ Keep README.md updated
✅ Use `.gitignore` to exclude unwanted files

## 🎉 You're Done!

Your SelfHealth AI project is now on GitHub!

**Next Steps:**
- Share your GitHub link with others
- Enable GitHub Pages for live site
- Add more features and push updates
- Consider adding issues/discussions for collaboration

---

**Questions?** Check [GitHub Help](https://docs.github.com/en)
