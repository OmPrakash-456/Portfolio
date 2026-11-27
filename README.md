# Om Prakash R — AI & Data Science Portfolio

A modern, responsive personal portfolio built with **React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide Icons**.

## Features

- **Dark & Light Theme**: Obsidian/charcoal dark mode default with subtle blue/purple accents and persistent theme toggle.
- **Interactive Hero Neural Canvas**: Custom HTML5 Canvas particle constellation and orbital 3D projection ring (respects `prefers-reduced-motion`).
- **Centralized Content Config**: Update all profile details, placeholders, projects, skills, and links from a single file: [`src/data/portfolioData.ts`](src/data/portfolioData.ts).
- **Interactive Project Showcase**: Filter projects by technology and inspect full architecture, problem statements, and implementation status in an accessible modal.
- **Downloadable Resume PDF**: Ships with a clean starter PDF at `public/Om_Prakash_R_Resume.pdf` ready to replace with your finalized resume.
- **Responsive & Accessible**: Mobile drawer menu, scroll progress indicator, active section highlighting, and back-to-top button.

## Running Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open the local URL printed in the terminal (typically `http://localhost:5173`).

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```

## Customizing Your Details

Before publishing, replace the editable placeholders in [`src/data/portfolioData.ts`](src/data/portfolioData.ts):

1. **Contact & Social Links**: Update `email`, `githubUrl`, `linkedinUrl`, and set `isEmailPlaceholder` / `isGithubPlaceholder` / `isLinkedinPlaceholder` to `false`. Optionally set `formEndpoint` to a Formspree URL for direct form submissions.
2. **Profile Photo**: Save your headshot to `public/profile.jpg` and set `personal.profileImageUrl` to `'/profile.jpg'`.
3. **Resume PDF**: Replace `public/Om_Prakash_R_Resume.pdf` with your latest resume PDF.
4. **Projects & Experience**: Add `githubUrl` and `liveDemoUrl` links as repositories go live, and update your internship company name, dates, and confirmed achievements.
5. **Education & Certifications**: Fill in your admission year, expected graduation year, optional CGPA, and verified certifications.

## Deploying to Vercel

This repository includes `vercel.json` preconfigured for Vite:

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repository.
3. Keep the default Vite settings (`npm run build` / output directory `dist`) and click **Deploy**.
