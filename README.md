# Portfolio — João Antonio de Lima Gonçalves

Modern, responsive, and performance-oriented personal developer portfolio website. Built following Clean Architecture pragmatism, deterministic Test-Driven Development (TDD), and strict Conventional Commits.

## Status

**Complete & Production-Ready**. All core functional requirements, static page generation, verified project showcases, and a secure contact endpoint with Gmail integration are implemented and tested.

## Features

- **High-Performance Architecture**: Static site generation (SSG) with Astro (Zero-JS by default) and selective interactive React islands.
- **Verified Engineering Projects**: Showcase of authentic projects across Systems Programming, Game Development, Full Stack, and Automation:
  - **SpawnOfWraeclast**: Idle RPG in C#/.NET with complex loot and progression systems.
  - **Titan**: Low-level game engine and hardware rendering experiments in C with SDL3.
  - **Cerium**: Desktop application built with Tauri, Rust, and TypeScript.
  - **Discord Party Manager**: Automation bot with slash commands in TypeScript and Discord.js.
  - **QuizGen**: Interactive web application built with React, TypeScript, and Tailwind CSS.
- **Dedicated Project Case Studies**: Individual static pages (`/projects/[slug]`) detailing problem statements, architectures, and technical challenges.
- **Studies & Knowledge Base**: Dedicated studies tab (`/studies`) and dynamic static pages (`/studies/[slug]`) rendering Markdown articles with custom typography, tables, and dark theme styling matching the site.
- **Secure Contact Form**: Dedicated server endpoint (`POST /api/contact`) sending real emails via Gmail SMTP/TLS with in-memory rate limiting and invisible honeypot anti-spam defense.
- **Developer-Oriented Aesthetics**: Dark theme by default, clean typography, responsive layout, accessible navigation, and reduced-motion support.
- **SEO & Discoverability**: Semantic HTML5, Open Graph tags, Twitter Cards, `robots.txt`, and automated `sitemap.xml`.

## Requirements

- **Node.js**: `^24.0.0`
- **pnpm**: `^11.0.0`

## Setup

```bash
pnpm install
```

## Configuration

Copy `.env.example` to `.env` to configure email dispatching credentials:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `GMAIL_USER` | Gmail account address used for sending emails via SMTP |
| `GMAIL_APP_PASSWORD` | App-specific password generated in Google Account security settings |
| `CONTACT_RECIPIENT_EMAIL` | Recipient address where portfolio contact messages are delivered |
| `PORT` | Optional server port (defaults to 4321) |

## Development Server

To start the local development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:4321`.

## Automated Testing & Quality Checks

Run the deterministic Vitest test suite:

```bash
pnpm test
```

Run TypeScript strict type checking:

```bash
pnpm typecheck
```

## Production Build

To build the application for production:

```bash
pnpm build
```

The output will be generated in `dist/` with statically pre-rendered HTML pages and the server adapter entrypoint for the contact API.

To preview the production build locally:

```bash
pnpm preview
```

## Deployment to GitHub Pages

The project includes an automated GitHub Actions workflow (`.github/workflows/deploy.yml`) that runs typecheck, unit/integration tests, and deploys the static build directly to GitHub Pages on every push to `main`.

To enable deployment on GitHub:
1. Navigate to your repository on GitHub: **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.
3. Push to `main` (or run manually via **Actions** > **Deploy to GitHub Pages** > **Run workflow**).

## Architecture & Engineering Documents

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Comprehensive architectural design, dependency rules, and component responsibilities.
- [docs/decisions/0001-stack-selection.md](docs/decisions/0001-stack-selection.md) — Architecture Decision Record (ADR) on technology selection and secure email backend.
- [PROJECT_SPEC.md](PROJECT_SPEC.md) — Original project specification and requirements.
- [AGENTS.md](AGENTS.md) — Engineering guidelines, TDD workflow, and code quality standards.
- [CONTRIBUTING.md](CONTRIBUTING.md) — Contribution process and Conventional Commits format.
