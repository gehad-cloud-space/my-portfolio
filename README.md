# Gehad's Portfolio

A personal portfolio website showcasing infrastructure, DevOps projects, certifications, blog posts, and contact information.

## Overview

This repository contains a modern, responsive portfolio built with Next.js, TypeScript, and Tailwind CSS. It highlights technical skills, recent projects, certifications, and blog articles.

Key sections in the site:
- Hero / Intro
- Technical skills grid
- Certifications
- Recent projects
- Blog previews
- Contact / Call to action

## Tech Stack

- Next.js (App Router)
- TypeScript
- React
- Tailwind CSS
- Cloudflare Workers & Pages

## Project Structure

- `app/` — Next.js app routes and pages
- `components/` — React components used across the site
- `content/` — Markdown/MDX blog content
- `data/` — JSON and data used by the site
- `lib/` — helper utilities
- `public/` — static assets (images, certificates, etc.)

## Local Development

Requirements: Node.js 18+ and npm

Install dependencies, run the dev server, and build for production:

```bash
npm install
npm run dev

# build and preview production build
npm run build
npm run start
```

## Deployment

This project is deployed to Cloudflare Workers & Pages and can also be hosted on any platform that supports Next.js.

## Customization

- Update content in `content/blog/` to add or edit blog posts.
- Update components in `components/` to change UI sections.
- Replace images and public assets in `public/`.

## Contributing

Pull requests are welcome. For bigger changes, open an issue first to discuss the change.

## Author & Contact

- Author: Gehad
- GitHub: gehadgkamel

If you'd like help adapting this portfolio for your own use, open an issue or submit a PR.


