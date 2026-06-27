# Sai Vishwa Babu - AI & ML Engineer Portfolio

A premium, production-quality, fully responsive personal portfolio website designed for a Graduate Student / Junior Machine Learning & AI Engineer targeting roles in Germany.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Live Demo & Build

This project is ready to be built and deployed instantly.

### Tech Stack
* **Framework**: Next.js 15 (App Router)
* **Language**: TypeScript
* **Styling**: Tailwind CSS
* **Animations**: Framer Motion (Scroll animations, fade-ins, physics-based springs)
* **Icons**: Lucide React + Custom SVG Brand Icons

---

## ✨ Features

1. **Sticky Glassmorphism Navbar**: Blurred glass navigation with smooth scrolling page links and active status tracking.
2. **Interactive Hero Section**: Contains an orbiting skill cloud, call-to-actions, and social profiles.
3. **Structured About Section**: Clean copy outlining credentials and "Currently Looking For" card grid.
4. **Grouped Skills Card Grid**: Skills categorised into ML/DL, Generative AI, Databases, Programming, and DevOps.
5. **Timeline Career Tracking**: Vertical timeline indicating roles, companies, dates, and bullet descriptions.
6. **Detailed Projects Grid**:
   - Dynamic tag filtering (All, CV, LLM/RAG, etc.).
   - Interactive detail modals highlighting: The Problem, Approach/Implementation, and Key Features.
7. **Education & Languages**: Visual language progress trackers alongside degrees.
8. **Credentials**: Awards, certifications (NPTEL, Udemy), and patent details.
9. **Interactive Contact Form**: Custom client-side validation and transition success screen.
10. **Global Polish**: Floating back-to-top button, animated gradient meshes, and custom dark scrollbars.

---

## 📁 Project Structure

```bash
├── app/                  # Next.js App router (pages, layout, global styles)
├── components/           # Reusable UI components (Hero, Navbar, Experience, etc.)
│   └── icons.tsx         # Custom brand SVG icons (Github, Linkedin)
├── data/                 # Content configuration modules
│   └── portfolio.ts      # Main portfolio data (experiences, projects, skills)
├── public/               # Static assets
│   └── Sai_Vishwa_Babu_CV.pdf  # Place CV PDF here
├── tsconfig.json         # TypeScript configuration
└── tailwind.config.ts    # Tailwind CSS styling settings
```

---

## 🛠️ Getting Started (Local Development)

Ensure you have [Node.js](https://nodejs.org/) installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### 3. Build for Production
Verify typescript compilation and produce an optimized build:
```bash
npm run build
```

---

## 📄 Customizing Resume Content

All portfolio details are centraly managed in the **`data/portfolio.ts`** file. You can easily open and modify this file to update:
- Personal information (Email, GitHub, LinkedIn handles)
- Skills and categorization groups
- Projects, problems, approaches, and features
- Educational timeline
- Certifications, credentials, and achievements

### 🎯 CV Placement
Place your updated CV PDF file inside the `public/` directory and name it:
`public/Sai_Vishwa_Babu_CV.pdf`

The download buttons on the page point directly to `/Sai_Vishwa_Babu_CV.pdf` for seamless downloads.

---

## ☁️ Deployment (Vercel)

The easiest way to deploy this Next.js app is to use the **Vercel Platform**:

1. Push this workspace to your GitHub account.
2. Log in to [Vercel](https://vercel.com).
3. Click **Add New Project** and import your portfolio repository.
4. Vercel automatically detects Next.js settings. Click **Deploy**.
5. Your portfolio is live in under 2 minutes!
