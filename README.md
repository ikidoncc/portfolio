# Portfolio — João Antonio de Lima Gonçalves

Modern, responsive and professional developer portfolio website.

## Status

In development (Phase 1 / Setup complete). Core architecture and test runner configured.

## Requirements

- **Node.js**: `^24.0.0`
- **pnpm**: `^11.0.0`

## Setup

```bash
pnpm install
```

## Configuration

Copy `.env.example` to `.env` and fill in the required variables for local testing:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `GMAIL_USER` | Gmail account address used for sending emails via SMTP |
| `GMAIL_APP_PASSWORD` | App-specific password generated in Google Account security settings |
| `CONTACT_RECIPIENT_EMAIL` | Recipient address where portfolio contact messages are delivered |
| `PORT` | Optional server port (defaults to 4321) |

## Run

To start the local development server:

```bash
pnpm dev
```

## Test

To run the test suite (Vitest):

```bash
pnpm test
```

To run TypeScript verification:

```bash
pnpm typecheck
```

## Build

To create the production build:

```bash
pnpm build
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Architecture Decisions](docs/decisions/)
  - [ADR-0001: Seleção de Stack Tecnológica e Arquitetura do Backend](docs/decisions/0001-stack-selection.md)
- [Contributing](CONTRIBUTING.md)
- [Engineering Guidelines](AGENTS.md)
