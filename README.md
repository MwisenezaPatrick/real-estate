# Real Estate - Modern Portfolio Website

A responsive real estate portfolio website built with React, Vite, Tailwind CSS, Bootstrap, and Framer Motion. Features smooth animations, project showcases, testimonials, and contact form.

## Features
- Responsive design (mobile-first)
- Animated components with Framer Motion
- Project gallery with real estate images
- Client testimonials carousel
- Contact section with toast notifications
- Dark/light theme logos
- Fast HMR with Vite

## Tech Stack
- React 19 + React DOM
- Vite (bundler)
- Tailwind CSS v4 + Bootstrap 5
- Framer Motion (animations)
- React Toastify (UI feedback)

## Demo
Live site:https://real-estate-eight-bice.vercel.app/

## Quick Start
1. Clone repo:
   ```
   git clone https://github.com/MwisenezaPatrick/real-estate.git
   cd real-estate
   ```
2. Install:
   ```
   npm install
   ```
3. Dev server:
   ```
   npm run dev
   ```
   Visit `http://localhost:5173`

4. Build & Preview:
   ```
   npm run build
   npm run preview
   ```

## Project Structure
```
.
├── public/             # Favicon, header image
├── src/
│   ├── components/     # Header, Navbar, About, Projects, Testimonials, Contact, Footer
│   ├── assets/         # Logos, icons, profile/project images
│   ├── App.jsx         # Root component
│   ├── main.jsx        # Entry point
│   └── index.css       # Styles
├── package.json        # Dependencies & scripts
├── vite.config.js      # Vite + React plugin
├── index.html          # Entry HTML
└── .gitignore          # Node modules, dist, etc.
```

## Deployment
- **Vercel** (recommended): `npm i -g vercel`, `vercel login`, `vercel`
- **Netlify**: Connect GitHub or drag `dist/`
- **GitHub Pages**: Install `vite-plugin-gh-pages`, configure base, build/deploy

## Scripts
- `npm run dev` - Development
- `npm run build` - Production build
- `npm run lint` - ESLint check
- `npm run preview` - Local prod preview

## Contributing
1. Fork repo
2. Create feature branch
3. Commit changes
4. Push & PR

## License
MIT License

Built with ❤️ using Vite + React

