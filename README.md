# Button Component Documentation

A complete, production-ready documentation page for the Button component, built with Next.js and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000/button-docs](http://localhost:3000/button-docs) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📦 Deployment to Vercel

### Step 1: Push Code to GitHub

1. **Initialize Git repository** (if not already done):
```bash
cd button-docs-project
git init
```

2. **Create a new repository on GitHub**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it (e.g., `button-documentation`)
   - Don't initialize with README (we already have one)
   - Click "Create repository"

3. **Add files and push to GitHub**:
```bash
git add .
git commit -m "Initial commit: Button documentation page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### Step 2: Connect Repository to Vercel

1. **Sign up/Login to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up or log in with your GitHub account

2. **Import your project**:
   - Click "Add New..." → "Project"
   - Select your GitHub repository (`button-documentation`)
   - Vercel will auto-detect Next.js settings

3. **Configure project** (usually auto-detected):
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)

4. **Environment Variables** (if any):
   - Add any environment variables if needed
   - For this project, none are required

5. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)

### Step 3: Access Your Live Site

Once deployed, Vercel will provide you with:
- **Production URL**: `https://yourproject.vercel.app`
- **Documentation Page**: `https://yourproject.vercel.app/button-docs`

Your documentation is now live! 🎉

## 📁 Project Structure

```
button-docs-project/
├── app/
│   ├── button-docs/
│   │   └── page.tsx          # Main documentation page
│   ├── globals.css            # Global styles with Tailwind
│   └── layout.tsx             # Root layout
├── components/
│   └── Button.tsx             # Button component
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Vercel** - Deployment platform

## 📝 Features

- ✅ Complete documentation with all sections
- ✅ Interactive button examples
- ✅ Responsive design
- ✅ Accessibility guidelines
- ✅ Do's and Don'ts examples
- ✅ Code snippets
- ✅ Production-ready build

## 🔧 Customization

### Change the Route

To change the documentation route from `/button-docs` to something else:

1. Rename the folder: `app/button-docs/` → `app/your-route/`
2. Update the page file: `app/your-route/page.tsx`

### Modify Button Styles

Edit `components/Button.tsx` to customize button appearance and behavior.

### Update Documentation Content

Edit `app/button-docs/page.tsx` to modify any documentation content.

## 📄 License

MIT

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

