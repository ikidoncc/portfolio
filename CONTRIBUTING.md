# Contributing

## Development principles

Follow the repository's `AGENTS.md`. Keep changes focused, test behavior, and document meaningful changes.

## Typical workflow

1. Read the relevant code and existing documentation.
2. Clarify acceptance criteria and identify affected boundaries.
3. Add or update a test before implementation when practical (Red).
4. Implement the smallest passing change (Green).
5. Refactor without changing behavior (Refactor).
6. Run the project's relevant checks.
7. Update documentation if setup, behavior, configuration, architecture, or public interfaces changed.
8. Review the final diff for unrelated changes and accidental secrets.

## Commit messages

Use Conventional Commits:

`<type>[optional scope][!]: <description>`

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Examples:

- `feat(portfolio): add project detail pages`
- `fix(contact): validate email address`
- `test(contact): cover invalid form submissions`
- `docs: explain local setup`

Use imperative wording and no trailing period. For breaking changes, use `!` and explain the change in a `BREAKING CHANGE:` footer.

## Pull request / change summary

Describe:
- What changed and why.
- Important implementation decisions.
- Tests and checks executed (with actual outcomes).
- Documentation changes.
- Known limitations or follow-up work.
