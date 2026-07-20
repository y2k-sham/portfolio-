# PRD — sham? Portfolio

## Problem statement (verbatim)
Generate a portfolio website for a person name "sham?" A young developer in skills add web designing & development, minecraft plugins (java), json ui (minecraft pe), Mediapipe(touch designer), ui ux, documentary editing, and add some random ammount of servers 4-5 I've been staff at (discord) and built minecraft servers in about add A young developer & web designer the website should be minimiastic black white theme and use coolvetica rg font in all of the website (this should be in bold)

## User choices
- Socials: Discord, GitHub, Email, Twitter/X (placeholders)
- Servers: 5 total (3 Discord staff + 2 Minecraft built)
- Projects showcase: yes, with placeholder cards
- Resume button: no
- Contact form: yes, functional (stored in MongoDB)

## Architecture
- FastAPI backend (`/api/*`) + Motor/MongoDB
- React 19 frontend, Tailwind, framer-motion, lenis, sonner
- Single-page portfolio with anchor-scroll sections

## Implemented (2025-12)
- Coolvetica bold everywhere (via cdnfonts.com import)
- Kinetic hero with masked line-by-line reveal + parallax framed photo
- Custom dot + ring cursor (mix-blend-mode difference)
- Lenis smooth-momentum scrolling
- Editorial slow marquee
- 4 numbered manifesto chapters
- 6 skills list w/ hover translate
- 4 project cards with grayscale imagery + spotlight radial hover
- 5 servers list (Discord + Minecraft)
- Functional contact form → `POST /api/contact` (Mongo persisted)
- Film-grain overlay, hairline dividers, sharp buttons
- All interactive elements have `data-testid`
- Backend endpoints: `GET /api/`, `POST /api/contact`, `GET /api/contact`

## Testing
- iteration_1.json: 100% pass on both backend and frontend

## Backlog (P1/P2)
- P1: Real content — swap placeholder social handles, project names, server names
- P1: Add project detail pages / case studies
- P2: SEO metadata, OpenGraph card
- P2: Simple admin view for contact messages
- P2: Optional dark→light theme toggle (still strict b/w)
