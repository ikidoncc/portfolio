# Architecture

## Purpose and Scope

Personal developer portfolio for João Antonio de Lima Gonçalves. It serves as his digital engineering identity, presenting his background, authentic software development projects, technical skills, and a functional, secure contact form connected to his Gmail inbox.

## Architectural Style

The application adheres to pragmatic Clean Architecture principles, ensuring that business and domain rules remain completely independent of user interface frameworks and external delivery mechanisms.

```mermaid
flowchart TD
    subgraph Presentation ["Presentation Layer (Astro & React)"]
        UI["Astro Static Pages: Home, Projects, About, Skills"]
        Island["React Island: ContactForm.tsx (client:visible)"]
        Endpoint["Astro API Route: POST /api/contact"]
    end

    subgraph Core ["Core Domain & Application (Pure TypeScript)"]
        Entities["Entities: ContactMessage, Project, Profile"]
        Validation["Validation: Zod Schemas & Honeypot Checks"]
        UseCaseSend["UseCase: SendContactMessageUseCase"]
        UseCaseGet["UseCase: GetProjectsUseCase"]
        Ports["Ports (Interfaces): EmailSenderPort, RateLimiterPort"]
    end

    subgraph Infrastructure ["Infrastructure Layer"]
        EmailAdapter["Adapter: GmailSmtpSender (Nodemailer / TLS)"]
        SecurityAdapter["Adapter: InMemoryRateLimiter"]
        StaticData["Data: projects.data.ts, profile.data.ts"]
    end

    Island -->|Fetch JSON| Endpoint
    Endpoint --> UseCaseSend
    UseCaseSend --> Validation
    UseCaseSend --> Entities
    UseCaseSend --> Ports
    Ports -.-> EmailAdapter
    Ports -.-> SecurityAdapter
    UI --> UseCaseGet
    UseCaseGet --> StaticData
```

## Main Components

| Layer | Component Path | Responsibility | Depends on |
|---|---|---|---|
| **Domain** | `src/core/domain/entities/contact.ts` | Validation schema (Zod) and honeypot detection | None |
| **Domain** | `src/core/domain/entities/project.ts` | Types for projects, categories, and case study details | None |
| **Domain** | `src/core/domain/entities/profile.ts` | Types for personal bio, education, and skills | None |
| **Domain** | `src/core/domain/entities/study-article.ts` | Entity types for markdown study articles and taxonomy | None |
| **Ports** | `src/core/ports/email-sender.port.ts` | Inversion of control contract for email delivery | `ContactMessage` |
| **Ports** | `src/core/ports/rate-limiter.port.ts` | Inversion of control contract for rate limiting | None |
| **Application** | `src/core/use-cases/send-contact-message.use-case.ts` | Orquestration of message validation, anti-spam, and dispatching | Ports, Domain |
| **Application** | `src/core/use-cases/get-projects.use-case.ts` | Query operations for project listing, filtering, and slug resolution | `Project` |
| **Application** | `src/core/use-cases/get-study-articles.use-case.ts` | Query operations for studies listing, date ordering, and slug lookup | `StudyArticle` |
| **Infrastructure** | `src/infrastructure/email/gmail-smtp-sender.ts` | Nodemailer SMTP/TLS adapter with HTML sanitization | `EmailSenderPort` |
| **Infrastructure** | `src/infrastructure/security/in-memory-rate-limiter.ts` | Sliding window rate limiting implementation | `RateLimiterPort` |
| **Infrastructure** | `src/infrastructure/data/` | Structured, verified data for projects and profile | Domain entities |
| **Infrastructure** | `src/infrastructure/data/studies.loader.ts` | Markdown loader & YAML frontmatter parser | `StudyArticle` |
| **Presentation** | `src/presentation/components/ContactForm.tsx` | Interactive React island for form state and feedback | API Route |
| **Presentation** | `src/presentation/pages/api/contact.ts` | Astro API Route handler for `POST /api/contact` | `SendContactMessageUseCase` |
| **Presentation** | `src/pages/projects/[slug].astro` | Static pre-rendered case study pages (`getStaticPaths`) | Layout, Projects data |
| **Presentation** | `src/pages/studies/index.astro` | Studies index listing page with category badges | Layout, GetStudyArticlesUseCase |
| **Presentation** | `src/pages/studies/[slug].astro` | Dynamic markdown study pages with portfolio theme | Layout, Markdown Content |

## Dependency Rules

Dependencies strictly point inward toward stable business logic:
- Core domain and use case modules do not import Astro, React, or Nodemailer.
- External adapters communicate with application use cases exclusively through explicit Port interfaces.
- Presentation routes and components consume use cases and domain models directly.

## Key Data & Request Flows

### 1. Contact Form Submission Flow

```mermaid
sequenceDiagram
    autonumber
    actor Visitor
    participant Form as ContactForm (React Island)
    participant API as /api/contact (Astro Route)
    participant UC as SendContactMessageUseCase
    participant Limiter as InMemoryRateLimiter
    participant Adapter as GmailSmtpSender
    actor Gmail as João's Gmail Inbox

    Visitor->>Form: Fills form & clicks "Send Message"
    Form->>Form: Validates fields locally
    Form->>API: POST /api/contact (JSON payload)
    API->>UC: execute(command)
    UC->>Limiter: isRateLimited(clientIp)
    alt Rate Limit Exceeded
        Limiter-->>UC: true
        UC-->>API: { success: false, error: 'RATE_LIMIT_EXCEEDED' }
        API-->>Form: 429 Too Many Requests
        Form-->>Visitor: Displays rate limit warning
    else Normal Flow
        Limiter-->>UC: false
        UC->>UC: Validate fields with Zod & check honeypot
        alt Honeypot Filled (Spam)
            UC-->>API: { success: true } (silent drop)
            API-->>Form: 200 OK
        else Valid Message
            UC->>Adapter: send(message)
            Adapter->>Gmail: Secure SMTP dispatch (TLS)
            Gmail-->>Adapter: Delivery confirmed
            Adapter-->>UC: Resolved
            UC-->>API: { success: true }
            API-->>Form: 200 OK
            Form-->>Visitor: Displays success message & resets fields
        end
    end
```

### 2. Static Site Generation (SSG) Flow

At build time (`pnpm build`):
1. Astro loads `src/pages/index.astro` and renders `Hero`, `Projects`, `About`, `Skills`, and `Contact`.
2. Astro compiles `src/pages/projects/[slug].astro` using `getStaticPaths()`, generating dedicated HTML pages for all 5 verified projects:
   - `/projects/spawn-of-wraeclast/index.html`
   - `/projects/titan/index.html`
   - `/projects/cerium/index.html`
   - `/projects/discord-party-manager/index.html`
   - `/projects/quizgen/index.html`
3. `@astrojs/sitemap` automatically discovers all generated routes and generates `dist/client/sitemap-0.xml` and `sitemap-index.xml`.

## Testing Strategy

- **Deterministic Unit Testing**:
  - `src/tests/unit/contact-message.entity.test.ts`: Validates boundary constraints and honeypot detection.
  - `src/tests/unit/rate-limiter.test.ts`: Validates windowing and limit resets.
  - `src/tests/unit/send-contact-message.use-case.test.ts`: Validates use case branches with mocked ports.
  - `src/tests/unit/get-projects.use-case.test.ts`: Validates category filtering and slug lookups.
  - `src/tests/unit/profile-data.test.ts`: Validates data schema consistency.
  - `src/tests/unit/gmail-smtp-sender.test.ts`: Validates email client formatting and HTML sanitization.
  - `src/tests/unit/seo-metadata.test.ts`: Validates SEO assets and robots.txt.
- **Integration Testing**:
  - `src/tests/integration/contact-endpoint.test.ts`: Validates status codes (`200`, `400`, `405`, `429`) across HTTP request objects.

To run tests: `pnpm test`.
To verify type safety: `pnpm typecheck`.
To execute production build: `pnpm build`.
