# 🚀 Deployment Guide: Button Documentation to Vercel

This guide will walk you through deploying your Button documentation page to Vercel.

## Prerequisites

✅ Node.js 18+ installed  
✅ GitHub account  
✅ Vercel account (free tier works perfectly)

---

## Step 1: Push Code to GitHub

### 1.1 Initialize Git (if not already done)

```bash
cd button-docs-project
git init
```

### 1.2 Create a New GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in:
   - **Repository name**: `button-documentation` (or your preferred name)
   - **Description**: "Button component documentation page"
   - **Visibility**: Public or Private (your choice)
   - ⚠️ **DO NOT** check "Initialize with README" (we already have files)
4. Click **"Create repository"**

### 1.3 Push Your Code

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit: Button documentation page"

# Rename branch to main (if needed)
git branch -M main

# Add remote (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/button-documentation.git
git push -u origin main
```

---

## Step 2: Connect Repository to Vercel

### 2.1 Sign Up / Login to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"** (recommended for easy integration)

### 2.2 Import Your Project

1. After logging in, click **"Add New..."** → **"Project"**
2. You'll see a list of your GitHub repositories
3. Find and click **"Import"** next to your `button-documentation` repository

### 2.3 Configure Project Settings

Vercel will auto-detect Next.js, but verify these settings:

- **Framework Preset**: `Next.js` ✅
- **Root Directory**: `./` (leave as default)
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅ (auto-detected)
- **Install Command**: `npm install` ✅

**No changes needed** - Vercel handles everything automatically!

### 2.4 Deploy

1. Click the **"Deploy"** button
2. Wait 1-2 minutes for the build to complete
3. You'll see a success message with your live URL! 🎉

---

## Step 3: Access Your Live Documentation

After deployment, you'll get:

### Production URL
```
https://yourproject.vercel.app
```

### Documentation Page
```
https://yourproject.vercel.app/button-docs
```

**Example:**
```
https://button-documentation.vercel.app/button-docs
```

---

## ✅ Verification Checklist

- [ ] Code pushed to GitHub
- [ ] Repository connected to Vercel
- [ ] Build completed successfully
- [ ] Documentation page accessible at `/button-docs`
- [ ] All buttons and interactions working
- [ ] Responsive design works on mobile

---

## 🔄 Updating Your Documentation

After making changes:

1. **Commit and push to GitHub:**
```bash
git add .
git commit -m "Update documentation"
git push
```

2. **Vercel automatically deploys** - Your changes will be live in 1-2 minutes!

---

## 🛠️ Troubleshooting

### Build Fails

- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Run `npm run build` locally to test

### Page Not Found (404)

- Verify the route is `/button-docs` (not `/button-docs/`)
- Check that `app/button-docs/page.tsx` exists

### Styles Not Loading

- Ensure `tailwind.config.js` includes all content paths
- Check that `globals.css` imports Tailwind directives

### Need Help?

- Check [Vercel Documentation](https://vercel.com/docs)
- Review [Next.js Deployment Guide](https://nextjs.org/docs/deployment)

---

## 🎉 You're Done!

Your Button documentation is now live and publicly accessible! Share the URL with your team or clients.

**Next Steps:**
- Customize the documentation content
- Add more component examples
- Set up a custom domain (optional)

