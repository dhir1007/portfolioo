# Dhir Katre — Portfolio

A modern, dark-themed portfolio website built with React, TypeScript, Tailwind CSS v4, and Framer Motion.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Netlify

1. Push the repo to GitHub
2. Connect your GitHub repo to [Netlify](https://app.netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy

### Vercel

```bash
npm i -g vercel
vercel
```

### Static hosting

Run `npm run build` and serve the `dist/` folder with any static file server.

## Tech Stack

- **React 19** + TypeScript
- **Vite** — blazing-fast dev server and bundler
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/vite`
- **Framer Motion** — scroll-triggered animations
- **Lucide React** — icons
- **Inter Variable** + **Playfair Display Variable** — typography

## Project Structure

```
src/
├── App.tsx                 # Root layout
├── main.tsx                # Entry point
├── index.css               # Global styles and theme tokens
├── components/
│   ├── Navbar.tsx           # Fixed nav with mobile menu
│   ├── Hero.tsx             # Full-screen hero with grain overlay
│   ├── About.tsx            # Bio, stats, and background
│   ├── FeaturedProjects.tsx # Top 3 showcase (list layout)
│   ├── AllProjects.tsx      # Full project grid with category filters
│   ├── Skills.tsx           # Technical skills grouped by domain
│   ├── Experience.tsx       # Work history + education + patent
│   ├── Contact.tsx          # Contact CTA and social links
│   └── Footer.tsx           # Branding and footer links
├── data/
│   └── projects.ts          # All project data
└── hooks/
    └── useScrollReveal.ts   # Scroll-triggered animation hook
```

## Customization

- **Theme colors**: Edit CSS custom properties in `src/index.css`
- **Projects**: Add or edit entries in `src/data/projects.ts`
- **Content**: Update text directly in the components
