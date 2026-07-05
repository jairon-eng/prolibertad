# MicheLife Project Guide

## Product Vision

MicheLife is a private Life Operating System for Michelle and Jairon.

## Core Modules

- Home
- Proyecto Libertad
- Academy
- UK Journey
- Vault
- Wellness
- Settings

## Development Rules

- JavaScript only for now.
- React + Vite.
- React Router for navigation.
- Zustand for global state.
- No business logic unless the sprint asks for it.
- Do not modify package.json unless explicitly requested.
- Do not modify README unless explicitly requested.

## Folder Conventions

- `src/data` for shared static data.
- `src/router` for routing.
- `src/store` for global state.
- `src/components` for reusable components.
- `src/pages` for route-level pages.
- Later: `src/modules` for feature-specific modules.

## Sprint Workflow

- One sprint per branch.
- One pull request per sprint.
- Branch naming: `feature/name-of-work`.
- PR title: `Sprint X - Clear Title`.
- Every PR must include Objective, Deliverables, Validation.

## Validation

Every sprint must run:

- `npm run build`
- `npm run lint`

## Internationalization Note

The app will eventually support English and Spanish.

For now:

- Code, variables, components, and routes stay in English.
- UI text can stay in English until the i18n sprint.

## Codex Instructions

- Keep changes small.
- Touch only requested files.
- Do not add unrelated features.
- Do not add SaaS healthcare language.
- Do not add Members, Care Plans, Compliance, Messages, or Resources modules.
