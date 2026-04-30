# Rose Marie D. Mercadal - Developer Portfolio

A modern, interactive portfolio website for Rose Marie D. Mercadal - Frontend Developer & UI Designer with 6+ years of experience.

**Live Demo:** https://mercadalrosemarie.github.io/mercadsportfolio/

## Features

- **IDE-Style Interface** - Unique VS Code-inspired sidebar navigation
- **3D Globe Visualization** - Interactive Three.js globe with orbiting skill icons
- **Smooth Animations** - Powered by Framer Motion
- **Responsive Design** - Built with Tailwind CSS
- **Project Showcase** - Featured projects with hover effects
- **Sensor Data Visualization** - Galapagos Albatross tracking data from Movebank API
- **Glassmorphism UI** - Modern frosted glass design elements

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion 12
- **3D Graphics:** Three.js, React Three Fiber, React Three Drei
- **Font:** Geist (Vercel)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Project Structure

```
mercadal/
├── public/
│   └── mercafal.jpg        # Profile photo
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Main page
│   │   └── globals.css     # Global styles
│   └── components/
│       ├── Sidebar.tsx          # IDE-style navigation
│       ├── ThreeGlobe.tsx       # 3D globe component
│       ├── CustomCursor.tsx     # Animated cursor
│       └── sections/
│           ├── HomeSection.tsx
│           ├── AboutSection.tsx
│           ├── SkillsSection.tsx
│           ├── ProjectsSection.tsx
│           ├── ExperienceSection.tsx
│           ├── ContactSection.tsx
│           └── SensorDataSection.tsx
```

## Deployment

### Deploy on Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/mercadalrosemarie/mercadsportfolio)

Or connect your GitHub repository to Vercel for automatic deployments.

### Build for Production

```bash
npm run build
npm start
```

## License

This project is for personal portfolio use.

---

Built with Next.js by Rose Marie D. Mercadal
