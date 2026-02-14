# APEX FITNESS

A bold, high-performance landing page for a modern gym in Austin, TX. Built with React, Vite, and Tailwind CSS — designed to hit hard visually and convert visitors into members.

![Screenshot](screenshot-placeholder.png)

## Live Demo

[View Live](https://your-demo-url.vercel.app)

## Tech Stack

- **React 19** — Component-driven UI
- **Vite** — Lightning-fast build tooling
- **Tailwind CSS v4** — Utility-first styling
- **Google Fonts** — Bebas Neue + Space Grotesk
- **Custom Hooks** — IntersectionObserver scroll reveal & counter animations

## Features

- Fully responsive mobile-first design
- Scroll-triggered reveal animations
- Animated stat counters
- Mobile hamburger menu
- Smooth-scroll anchor navigation
- Aggressive micro-interactions (hover glow, scale, transforms)
- Angular clip-path section transitions
- Electric lime (#c8ff00) accent on dark (#0c0c0c) background

## Run Locally

```bash
git clone https://github.com/kevinguifarro/apex-fitness-landing.git
cd apex-fitness-landing
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Programs.jsx
│   ├── Pricing.jsx
│   ├── Trainers.jsx
│   ├── Stats.jsx
│   ├── Testimonials.jsx
│   ├── CTA.jsx
│   └── Footer.jsx
├── data/
│   ├── programs.js
│   ├── pricing.js
│   ├── trainers.js
│   └── testimonials.js
├── hooks/
│   ├── useScrollReveal.js
│   └── useCounter.js
├── App.jsx
├── main.jsx
└── index.css
```

## Author

**Kevin Guifarro** — [guifarro.dev](https://guifarro.dev)
