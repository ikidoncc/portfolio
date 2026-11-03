# Engineering Guidelines

These instructions apply only to this repository. Follow the existing project conventions unless they conflict with a requirement below.

## Operating principles

- Prefer the simplest maintainable solution that meets the current requirements.
- Optimize for readability, correctness, security, and ease of change—not speculative future scale.
- Inspect the existing codebase, build commands, tests, and conventions before changing anything.
- Make focused, incremental changes. Avoid unrelated refactors and unnecessary dependencies.
- Do not invent requirements, APIs, project facts, test results, or completed work.
- Ask before destructive actions, breaking changes, or changes with significant external side effects.

## Development workflow

For each task:

1. Understand the request and inspect the relevant code.
2. Identify constraints, affected components, and acceptance criteria.
3. For non-trivial changes, state a short implementation plan before editing.
4. Write or update a failing test first when the behavior can reasonably be tested (Red).
5. Implement the smallest change that makes the test pass (Green).
6. Refactor while keeping tests passing (Refactor).
7. Run relevant tests, linting, formatting, type checks, and build commands available in the project.
8. Update documentation when behavior, setup, architecture, configuration, or public interfaces change.
9. Summarize changes, validation performed, and any remaining risks.

Do not force TDD for purely editorial changes, generated files, or behavior that cannot reasonably be tested. In those cases, explain the alternative verification used. Never claim a test passed unless it was actually run.

## Architecture and design

- Apply Clean Architecture principles pragmatically: separate domain rules from infrastructure and delivery mechanisms where the project complexity justifies it.
- Keep dependencies pointing toward stable business/domain logic where practical.
- Keep modules cohesive and interfaces explicit.
- Avoid business logic in controllers, UI components, database adapters, or framework-specific entry points.
- Use dependency inversion when it reduces coupling or improves testability; do not add interfaces and layers mechanically.
- Prefer composition and clear boundaries over global state and hidden side effects.
- Do not introduce microservices, event buses, repositories, factories, or abstractions without a concrete need.
- Follow the language and framework idioms already established by the project.

## Testing

- Test observable behavior and important edge cases, not implementation details.
- Prefer fast, focused unit tests; add integration or end-to-end tests for important boundaries and workflows.
- Keep tests deterministic and independent.
- Fix the cause of a failing test; do not weaken or delete a test merely to make the suite pass.
- Do not add arbitrary coverage targets. Aim for meaningful coverage of critical behavior.
- If a test cannot be run, state why and provide the next-best verification.

## Documentation

- Keep the README useful: purpose, prerequisites, setup, run, test, and build instructions.
- Maintain `docs/ARCHITECTURE.md` when meaningful architectural boundaries or flows exist.
- Record significant, hard-to-reverse technical decisions as short ADRs in `docs/decisions/`.
- Document public interfaces, non-obvious behavior, configuration, and operational requirements.
- Prefer concise, actionable documentation. Do not document obvious code line by line.
- Update or remove stale documentation when implementation changes.

## Code quality and security

- Use descriptive names and small, cohesive functions/modules.
- Handle errors explicitly; avoid silently swallowing failures.
- Validate untrusted input at system boundaries.
- Never hardcode secrets, tokens, passwords, or private keys.
- Do not log credentials or sensitive personal data.
- Use established, maintained libraries for cryptography and security-sensitive protocols.
- Avoid unnecessary dependencies; explain any new dependency and why it is needed.
- Preserve backward compatibility unless the task explicitly permits a breaking change.

## Git and Conventional Commits

Every commit message must follow Conventional Commits:

`<type>[optional scope][!]: <description>`

Allowed common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Examples:
- `feat(auth): add password reset flow`
- `fix(api): handle missing user identifier`
- `test(domain): cover price calculation edge cases`
- `docs: document local development setup`
- `refactor!: replace legacy configuration format`

Rules:
- Use imperative, concise descriptions; do not end the subject with a period.
- Use a scope when it adds useful context.
- Use `!` and a `BREAKING CHANGE:` footer for breaking changes.
- Add a body/footer when context, issue references, or breaking-change details are useful.
- Never use vague messages such as `update`, `changes`, or `fix stuff`.
- Do not create commits, amend commits, rebase, or push unless the user explicitly asks or the task clearly authorizes that action.
- Before committing, inspect the staged diff and ensure it contains only intended changes.

## Completion criteria

A task is complete only when:
- The requested behavior is implemented.
- Relevant tests and checks have been run, or limitations are clearly stated.
- Necessary documentation is updated.
- No known accidental or unrelated changes remain.
- The final response summarizes what changed, checks run, and anything still outstanding.
