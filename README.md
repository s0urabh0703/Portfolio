# Sourabh Dewangan – Personal Developer & Data Science Portfolio

A modern, fast, recruiter-optimized portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

## 📁 Project Directory Structure
```
sourabh-dewangan-portfolio/
├── public/
│   ├── favicon.svg          # Custom SVG Favicon
│   └── resume.pdf           # Place your PDF resume here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Responsive sticky navbar + mobile drawer
│   │   ├── Hero.jsx         # Hero section with interactive terminal emulator
│   │   ├── About.jsx        # About me + Current tech exploration
│   │   ├── Skills.jsx       # Categorized skills with honest proficiency tiers
│   │   ├── Projects.jsx     # Featured projects grid with category filters
│   │   ├── ProjectModal.jsx # Detailed architecture & contribution inspector
│   │   ├── Experience.jsx   # Hackathons & Chegg expert timeline
│   │   ├── Certifications.jsx # EduSkills, GCP, Cisco & GfG credentials
│   │   ├── Contact.jsx      # Direct email trigger & inquiry form
│   │   ├── Footer.jsx       # Footer with back-to-top button
│   │   └── ResumeModal.jsx  # In-browser ATS-ready resume preview & print
│   ├── data/
│   │   └── portfolioData.js # All projects, skills, education & bio data in one place!
│   ├── App.jsx              # Main application root
│   ├── main.jsx             # React DOM root entry
│   └── index.css            # Tailwind directives & custom dark styling
├── index.html               # Clean HTML template with metadata & fonts
├── package.json             # NPM dependencies & scripts
├── tailwind.config.js       # Custom theme colors & typography
├── postcss.config.js        # PostCSS setup
├── vite.config.js           # Vite build configuration
└── README.md                # Quickstart documentation
```

---

## 🚀 Quick Start Guide

### 1. Extract & Open Project
Extract the zip file and navigate into the folder:
```bash
cd sourabh-dewangan-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Build for Production Deployment
```bash
npm run build
```
The output will be created inside the `dist/` directory, ready to deploy to **Vercel**, **Netlify**, or **GitHub Pages**.

---

## ✏️ How to Customize Your Info

1. **Edit Personal Details, Projects & Links:**
   Open `src/data/portfolioData.js`. You can easily add/edit:
   - Your Email address
   - LinkedIn profile link
   - GitHub repositories
   - New projects or certifications
   - Updated CGPA or achievements

2. **Add Your Resume File:**
   Replace the placeholder `public/resume.pdf` with your real resume PDF file so the "Download Resume" button downloads your document directly!
