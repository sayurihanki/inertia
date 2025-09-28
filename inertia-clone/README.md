# Inertia Studios Clone

A pixel-perfect recreation of the Inertia Studios website built with Next.js 14, TypeScript, and GSAP animations.

## Features

- **Sticky Header** with `mix-blend-mode:difference` for white text over content
- **Hero Section** with massive typography and hover-scaled media
- **Marquee Band** with smooth infinite scrolling
- **Project Cards** with image-to-video hover transitions
- **Scroll Animations** with GSAP ScrollTrigger:
  - Staggered parentheses reveal for titles
  - Upward reveal animations for text blocks
- **Responsive Design** with CSS clamp() and viewport units
- **Accessibility** with reduced motion support

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- GSAP + ScrollTrigger
- CSS Custom Properties
- React 18

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
app/
  layout.tsx          # Root layout with GSAP provider
  page.tsx           # Main page with all sections
  globals.css        # Design tokens and base styles
components/
  Header.tsx         # Sticky navigation header
  LinkArrow.tsx      # Arrow link component
  Band.tsx          # Marquee band component
  TitleWrap.tsx     # Animated title with parentheses
  Reveal.tsx        # Scroll-triggered reveal animations
  ProjectCard.tsx   # Project card with video hover
  VideoHover.tsx    # Video hover functionality
  Footer.tsx        # Contact footer
  GSAPProvider.tsx  # GSAP context provider
lib/
  gsap.ts           # GSAP configuration
public/
  icons/arrow.svg   # Arrow icon
  media/            # Placeholder images and videos
```

## Design Tokens

The project uses CSS custom properties for consistent spacing, typography, and colors:

- `--grid-margin`: Responsive container padding
- `--font-*`: Typography scale using clamp()
- `--bg`, `--fg`: Background and foreground colors
- `--swift`, `--ease`: Animation timing functions

## Animations

- **Parallax**: Hero media scales on hover
- **Scroll-pinned bands**: Marquee text loops infinitely
- **Staggered split of hero lines**: Title parentheses slide in with stagger
- **Reveal animations**: Text blocks slide up on scroll
- **Video hover**: Project cards swap to video on hover (desktop only)

## Browser Support

- Modern browsers with CSS Grid and Custom Properties support
- Reduced motion preferences respected
- Touch devices fallback to static images

## Development

The project uses:
- ESLint for code quality
- TypeScript for type safety
- GSAP for smooth animations
- CSS-only responsive design (no Tailwind)

## Production Build

```bash
npm run build
npm start
```

The build creates an optimized static site ready for deployment.