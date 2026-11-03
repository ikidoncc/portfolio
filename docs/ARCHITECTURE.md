# Architecture

## Purpose and scope

Personal developer portfolio for João Antonio de Lima Gonçalves. Presents background, verified software engineering projects, technical skills, and provides a secure contact form connected to Gmail.

## Architectural style

Modular architecture inspired by Clean Architecture principles:
- **Presentation (Delivery)**: Astro components for static presentation (zero-JS by default), React Islands for interactive form handling, and Astro API route endpoints (`POST /api/contact`).
- **Core (Domain & Use Cases)**: Pure TypeScript business logic, models, and validation schemas (Zod). Free of framework and presentation dependencies.
- **Infrastructure**: External adapters for SMTP/TLS email dispatching (Nodemailer), rate limiting, and project data loaders.

## Main components

| Component | Responsibility | Depends on |
|---|---|---|
| `src/core/domain` | Entities and validation rules (`ContactMessage`, `Project`, `Profile`) | None |
| `src/core/ports` | Interfaces and contracts (`EmailSenderPort`, `RateLimiterPort`) | Domain |
| `src/core/use-cases` | Application workflows (`SendContactMessageUseCase`) | Domain, Ports |
| `src/infrastructure` | External adapters (`GmailSmtpSender`, `InMemoryRateLimiter`, static data) | Ports, External libraries |
| `src/presentation` | Pages, Astro layout, interactive React islands, and API endpoints | Use Cases, Core Domain |

## Dependency rules

Dependencies point inwards toward stable domain and use-case boundaries:
- Domain rules do not import Astro, React, or Nodemailer.
- Use cases interact with external services only through explicit port interfaces.
- Presentation routes and components consume use cases and domain models.

## Testing strategy

- **Unit tests (`src/tests/unit`)**: Validate entities, schemas, use cases, and rate limiters with deterministic Vitest runners (mocking external IO).
- **Integration tests (`src/tests/integration`)**: Validate HTTP API endpoints and email gateway adapters.
- Test execution: `pnpm test`. Type checking: `pnpm typecheck`.

## Configuration and deployment

- Environment variables defined in `.env.example`.
- Production build: `pnpm build`.
