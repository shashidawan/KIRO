# Aarah Digital Studio

A modern, visually stunning portfolio website for Aarah Digital Studio - a creative digital agency based in Sri Lanka.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Three.js / React Three Fiber** - 3D graphics and animations
- **Framer Motion** - Scroll-triggered animations and transitions
- **Tailwind CSS** - Utility-first styling

## Features

- Interactive 3D hero section with floating geometric shapes
- Smooth scroll-triggered animations throughout
- Dark theme with purple/blue gradients and glassmorphism effects
- Fully responsive design (mobile + desktop)
- Modern glassmorphism UI elements

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: v22)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The dev server will start at `http://localhost:5173`.

### Build

```bash
npm run build
```

Production files will be output to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  components/
    Loader.jsx      - Loading animation
    Navbar.jsx      - Fixed navigation with glassmorphism
    Hero.jsx        - Full-viewport hero with 3D scene
    Scene3D.jsx     - React Three Fiber 3D elements
    Services.jsx    - Services grid with scroll animations
    Portfolio.jsx   - Portfolio gallery with hover effects
    About.jsx       - Studio story section
    Contact.jsx     - Contact form and social links
    Footer.jsx      - Site footer
  App.jsx           - Main layout
  main.jsx          - Entry point
  index.css         - Global styles and Tailwind
```

## Contact

- WhatsApp: +94 78 206 7248
- Email: dawanshashi@gmail.com

## License

All rights reserved. (c) 2024 Aarah Digital Studio.
