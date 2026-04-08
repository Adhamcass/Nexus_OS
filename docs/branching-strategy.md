# Branching Strategy

Use a simple feature-branch workflow so V1 stays readable and easy to review.

## Permanent Branches

- `main`: stable branch for reviewed, ready-to-keep project history

## Working Branch Format

- `codex/init-project-foundation` for repository and setup work
- `codex/<feature-name>` for product implementation slices
- `codex/<fix-name>` for focused bug fixes

## Execution Rules

- Start each meaningful slice from the latest `main`
- Keep branches narrow and tied to one milestone or fix
- Merge small, complete slices instead of long-running mega branches
- Prefer one branch per dashboard subsystem while V1 is expanding
- Use conventional commit prefixes so history stays scannable
- Update `docs/branch-log.md` whenever we create a new shared branch

## Planned Near-Term Branches

- `codex/init-project-foundation`
- `codex/dashboard-shell-refine`
- `codex/dashboard-missions`
- `codex/dashboard-schedule`
- `codex/dashboard-updates`
- `codex/dashboard-progress-xp`
