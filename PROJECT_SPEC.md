# Portfolio Website — Project Specification

## 1. Project Overview

Develop a modern, responsive and professional personal portfolio website.

The website will serve as my professional identity on the internet, presenting my background, technical skills, software development projects, GitHub repositories and contact information.

The final result must look like a real developer portfolio, not a generic template.

### Main objectives

- Present my professional profile.
- Showcase my software development projects.
- Explain the technologies and engineering decisions behind each project.
- Provide direct access to GitHub repositories and live demonstrations.
- Allow recruiters, companies and developers to contact me.
- Establish a professional and recognizable visual identity.

---

## 2. Personal Information

Use the following information as the initial content.

**Name:** João Antonio de Lima Gonçalves

**Professional title:** Software Developer | Full Stack Developer

**Location:** Camaragibe, Pernambuco, Brazil.

**GitHub:** https://github.com/ikidoncc

**LinkedIn:** https://www.linkedin.com/in/ikidon/

**Education:** Técnico em Informática — Instituto Federal do Sertão Pernambucano (IF Sertão).

### Professional interests

- Software Engineering.
- Full Stack Development.
- Systems Programming.
- Linux and Open Source.
- Automation and Scripting.
- Game Development.
- Backend Development.
- Low-level Programming.

Do not invent professional experiences, certifications, technologies or achievements.

Allow all personal information to be easily edited.

---

## 3. Website Structure

The website must contain the following sections.

### 3.1 Home

Create an attractive landing page.

Required elements:

- Personal introduction.
- Professional title.
- Short professional description.
- Profile image or abstract visual element.
- Main call-to-action buttons:
  - View Projects.
  - Contact Me.
  - GitHub.
- Technology highlights.
- Featured projects.
- Short About Me section.

The initial screen should immediately communicate who I am and what I develop.

### 3.2 Projects

Create a dedicated projects section.

Each project must have its own card with:

- Project name.
- Short description.
- Technologies used.
- Project status.
- Repository link.
- Live demo link, when available.
- Project image or screenshot.

Projects should be categorized when appropriate:

- Web Development.
- Backend Development.
- Systems Programming.
- Game Development.
- Automation.
- Open Source.

#### Initial projects to include

Use these projects as initial portfolio entries. Verify their current implementation and repository information before publishing technical claims.

**SpawnOfWraeclast**
- An idle RPG inspired by Path of Exile.
- Built with C# and .NET.
- Focus on loot systems, item rarity and progression.

**Discord Party Manager**
- Discord bot for organizing League of Legends Flex parties.
- Built with TypeScript and Discord.js.
- Includes slash commands and party management.

**QuizGen**
- Quiz generation application.
- Built with React, TypeScript and Tailwind CSS.
- Focus on user interaction and frontend architecture.

**Titan**
- C-based game development project.
- Uses SDL3.
- Focus on low-level programming and game development.

**Cerium**
- Desktop application built with Tauri, Rust and TypeScript.

Additional projects can be added later.

### 3.3 About Me

Create a page explaining my background and development interests.

Include:

- Professional introduction.
- Educational background.
- Programming interests.
- Personal development philosophy.
- Technical learning journey.
- Career objectives.

The writing should be professional, authentic and straightforward.

Avoid exaggerated descriptions and generic motivational phrases.

### 3.4 Technologies and Skills

Create a section displaying my technical skills.

Organize technologies into categories:

**Programming Languages**
- C
- C#
- Rust
- TypeScript
- JavaScript
- Assembly

**Frontend**
- React
- HTML
- CSS
- Tailwind CSS

**Backend**
- .NET
- Node.js
- REST APIs

**Tools and Environments**
- Linux
- Arch Linux
- Git
- GitHub
- Docker
- SDL3
- Tauri

Only display technologies that have been confirmed as part of my actual experience.

Use visual indicators or categories instead of arbitrary skill percentages.

### 3.5 Contact

Create a dedicated contact page with a functional email form.

Required fields:

- Name.
- Email address.
- Subject.
- Message.

Requirements:

- Validate all fields.
- Validate email format.
- Display loading state during submission.
- Display success and error messages.
- Prevent duplicate submissions.
- Add spam protection.
- Ensure the form works on mobile devices.

### Email Integration

The contact form must send messages directly to my Gmail inbox.

Use a secure backend integration.

Preferred approach:
- Gmail API with OAuth 2.0.

Alternative:
- SMTP through a secure backend using Gmail App Passwords, if appropriate.

Security requirements:

- Never expose Gmail credentials in frontend code.
- Never expose API secrets in public environment variables.
- Validate and sanitize incoming data.
- Implement rate limiting.
- Protect the endpoint against automated spam.

The recipient Gmail address must be configurable through environment variables.

Do not simulate email delivery. The form must actually send messages.

---

## 4. Design and Visual Identity

### General aesthetic

Create a modern, minimalist, developer-oriented design.

Visual references:
- Linear.
- Vercel.
- GitHub.
- Raycast.
- Modern engineering portfolios.

### Design principles

- Dark theme as the default.
- Clean typography.
- Excellent spacing.
- Subtle animations.
- Consistent visual hierarchy.
- Minimal visual clutter.
- High contrast and readability.
- Responsive layouts.

### Suggested color palette

- Background: #09090B
- Secondary background: #121216
- Primary text: #FAFAFA
- Secondary text: #A1A1AA
- Accent: #8B5CF6
- Borders: #27272A

Colors should be centralized in design tokens.

### Typography

Use a modern sans-serif font.

Suggested fonts:
- Inter.
- Geist.
- Space Grotesk.

Use monospace typography for code-related details.

### Navigation

Create a responsive navigation bar containing:

- Home
- Projects
- About
- Skills
- Contact

Include:
- Active section indication.
- Mobile navigation menu.
- Smooth scrolling where appropriate.
- GitHub shortcut.

---

## 5. Additional Features

Implement the following features when appropriate.

### Interactive project details

Allow visitors to open individual project pages containing:

- Project overview.
- Problem being solved.
- Architecture.
- Technologies.
- Screenshots.
- Development challenges.
- Repository link.
- Demo link.

### GitHub integration

Where practical, integrate the GitHub API to display:

- Public repositories.
- Repository descriptions.
- Programming languages.
- Stars.
- Last updated date.

Do not make the website dependent on GitHub API availability.

Provide fallback content.

### Downloadable CV

Add a button to download my professional CV in PDF format.

### SEO

Implement:

- Page titles.
- Meta descriptions.
- Open Graph metadata.
- Semantic HTML.
- Sitemap.
- robots.txt.
- Appropriate favicon.
- Canonical URLs.

### Accessibility

Follow WCAG accessibility principles.

Include:
- Keyboard navigation.
- Proper contrast.
- Semantic HTML.
- Accessible forms.
- Alternative text for images.
- Reduced-motion support.

### Performance

Optimize:
- Image sizes.
- Font loading.
- JavaScript bundles.
- Initial rendering.
- Caching.

Avoid unnecessary dependencies.

---

## 6. Technical Architecture

The implementation should be modular, maintainable and documented.

If the project continues the Assembly experiment, use:

### Backend
- x86-64 Assembly.
- NASM syntax.
- Linux system calls.
- Custom HTTP server.
- Modular HTTP parsing and routing.

### Frontend
- HTML5.
- CSS3.
- JavaScript or TypeScript.

### Database

SQLite only if persistent application data becomes necessary.

### Email

Gmail API with OAuth 2.0 or a secure SMTP integration.

### Important architectural considerations

Assembly should not be used to implement cryptographic protocols or complex security mechanisms from scratch.

Use established and maintained libraries or services where necessary.

If the Assembly implementation becomes impractical for a production requirement, document the limitation and propose a secure alternative rather than silently replacing the architecture.

---

## 7. Development Methodology

Work incrementally.

### Phase 1 — Planning
- Define project structure.
- Establish architecture.
- Define design tokens.
- Create component organization.

### Phase 2 — Frontend
- Implement navigation.
- Create landing page.
- Create projects section.
- Create About section.
- Create skills section.
- Create contact page.

### Phase 3 — Backend
- Implement HTTP server.
- Implement routing.
- Implement contact endpoint.
- Integrate email delivery.

### Phase 4 — Integration
- Connect frontend and backend.
- Validate form submission.
- Test error handling.
- Test responsive behavior.

### Phase 5 — Optimization
- SEO.
- Accessibility.
- Performance.
- Security.
- Cross-browser testing.

### Phase 6 — Deployment
- Prepare production build.
- Configure environment variables.
- Configure HTTPS.
- Deploy the application.
- Document deployment procedures.

---

## 8. Code Quality Requirements

- Use clear naming conventions.
- Keep modules small and focused.
- Avoid unnecessary abstractions.
- Document complex implementations.
- Never hardcode credentials.
- Keep configuration separate from application logic.
- Use Git consistently.
- Include a README.md.
- Include setup and deployment instructions.
- Include error handling.
- Avoid unfinished placeholder functionality.

---

## 9. Expected Deliverables

At the end of development, provide:

1. Complete source code.
2. Functional responsive website.
3. Functional contact form with Gmail integration.
4. README.md.
5. Installation instructions.
6. Development instructions.
7. Production deployment guide.
8. Environment variable documentation.
9. Architecture documentation.
10. List of remaining limitations or improvements.

---

## 10. Final Quality Criteria

The website must:

- Look professionally designed.
- Work on desktop, tablet and mobile.
- Present real and verifiable projects.
- Have working navigation.
- Have a genuinely functional contact form.
- Be secure.
- Load efficiently.
- Be accessible.
- Be easy to maintain and extend.

Prioritize quality, consistency and functionality over unnecessary visual effects.

Do not consider the project complete until all essential features have been tested.
