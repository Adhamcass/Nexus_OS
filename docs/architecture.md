# Architecture

## Top-Level App Sections

- Dashboard
- Calendar
- Missions / Tasks
- Important Updates / Email
- Progress / XP
- Profile / Settings

## Recommended Folder Philosophy

- `src/app` for routes, layouts, and server-first pages
- `src/components` for reusable UI
- `src/lib` for helpers, shared types, and integrations
- `docs` for product and project context

## Architecture Principles

- Keep structure clean and modular
- Prefer simple server-first patterns
- Add client components only when interaction requires them
- Avoid abstractions that do not help V1
- Optimize for readability and expandability

## Modularity Notes

- Reuse a few strong patterns instead of many custom ones
- Keep data flow easy to follow
- Build thin slices that can later support more trackers and integrations
