<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Fun with Flags 🌍

A fun and interactive flag guessing game built with React, TypeScript, and powered by the Gemini API. Test your knowledge of world flags!

## 🚀 Live Demo

Once deployed, your app will be available at: `https://YOUR_GITHUB_USERNAME.github.io/FunwithFlags/`

## ✨ Features

- Interactive flag guessing quiz
- Real-time scoring system
- Powered by Gemini AI for country data
- Responsive design with beautiful animations
- Built with React 19 and Vite

## 🛠️ Run Locally

**Prerequisites:** Node.js (v18 or higher)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/FunwithFlags.git
   cd FunwithFlags
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`
   - Get your Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Add your key to `.env.local`:
     ```
     GEMINI_API_KEY=your_actual_api_key_here
     ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## 🚀 Deploy to GitHub Pages

### Initial Setup

1. **Create a GitHub repository:**
   - Go to [GitHub](https://github.com/new)
   - Create a new repository named `FunwithFlags`
   - Do NOT initialize with README (we already have one)

2. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Fun with Flags app"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/FunwithFlags.git
   git push -u origin main
   ```

3. **Add Gemini API Key to GitHub Secrets:**
   - Go to your repository on GitHub
   - Click on `Settings` → `Secrets and variables` → `Actions`
   - Click `New repository secret`
   - Name: `GEMINI_API_KEY`
   - Value: Your Gemini API key
   - Click `Add secret`

4. **Enable GitHub Pages:**
   - Go to `Settings` → `Pages`
   - Under "Build and deployment"
   - Source: Select `GitHub Actions`

5. **Trigger Deployment:**
   - The app will automatically deploy when you push to the `main` branch
   - You can also manually trigger deployment from the `Actions` tab

### After Deployment

Your app will be live at: `https://YOUR_GITHUB_USERNAME.github.io/FunwithFlags/`

## 🔄 Update Your Deployed App

Every time you push to the `main` branch, GitHub Actions will automatically rebuild and redeploy your app.

```bash
git add .
git commit -m "Your update message"
git push
```

## 🛠️ Tech Stack

- **React 19** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Gemini API** - AI-powered country data
- **GitHub Pages** - Hosting
- **GitHub Actions** - CI/CD

## 📝 Notes

- The Gemini API key is stored as a GitHub Secret and injected during build time
- The app uses GitHub Actions for automatic deployment
- Make sure to update the repository name in `vite.config.ts` if you rename your repo

## 📄 License

MIT License - feel free to use this project for learning and fun!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Made with ❤️ using React, TypeScript, and Gemini AI
