# Samyog Subedi — Portfolio

Source code for my personal portfolio website, live at **[samyogsubedi.com.np](https://samyogsubedi.com.np)**.

## About

Hi, I'm **Samyog Subedi** — a WordPress, PHP, and Full-Stack Web Developer.

I build WordPress plugins, third-party API integrations, payment workflows, and full-stack web applications with PHP and JavaScript. I'm open to full-time software engineering / full-stack roles and freelance work — **Remote / Global** or **on-site in Kathmandu, Nepal**.

## Site Overview

- **5 dedicated views:** Home, Experience, Skills & Edu, Projects, and Contact
- **Dual navigation:** switch pages via top tabs, vertical scroll / touch swipe, keyboard arrows, or the bottom indicator dots
- **Clean URLs:** path-based routing (`/`, `/experience`, `/skills`, `/projects`, `/contact`) with GitHub Pages SPA fallback (`404.html`)
- **Theme toggle:** light & dark mode persisted in `localStorage` (respects system preference by default) with theme-aware profile imagery
- **Contact composer:** pre-fills messages for WhatsApp (`@suvedi.samyog`), Gmail, or default email client, plus one-click copy on every channel

## Tech Stack

- **Frontend:** React 18, Vite, CSS3 (custom properties, responsive layout)
- **Deployment:** GitHub Actions → GitHub Pages (`master` branch) with custom domain (`public/CNAME`)

## Local Development

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Build production bundle into dist/
npm run preview   # Preview the production build locally
```

All site content is managed in [`src/data.js`](src/data.js).

## Connect

- **Website:** [samyogsubedi.com.np](https://samyogsubedi.com.np)
- **GitHub:** [github.com/suvedisamyog](https://github.com/suvedisamyog)
- **LinkedIn:** [linkedin.com/in/subedi-samyog](https://www.linkedin.com/in/subedi-samyog)
- **Email:** [officialsamyogsubedi@gmail.com](mailto:officialsamyogsubedi@gmail.com)
 