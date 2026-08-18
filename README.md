# Security Findings Dashboard - Candidate Repository

This private repository is the Angular 22 starter for Phase 2 of the Senior UI Developer assessment.

## Environment

- Node.js 24 LTS
- npm 11.17.0
- Angular 22.0.8 / CLI 22.0.9
- TypeScript 6.0.3
- NgRx 22.0.0-beta.0

NgRx 22 is pinned to the Angular 22-compatible prerelease because stable NgRx 22 was not available when this assessment version was created. Do not change pinned framework versions.

## Setup

```bash
npm ci
npm start
```

## Verification

```bash
npm run lint
npm run test:ci
npm run build
npm run build-storybook
```

## Supplied code

- `src/app/core/finding.models.ts`: transport and domain contracts.
- `src/app/core/mock-findings.service.ts`: deterministic 2,000-record snapshot and simulated stream.
- `src/app/core/assessment.config.ts`: unique repository seed.
- `.storybook/`: Storybook and accessibility configuration.
- `.github/workflows/ci.yml`: required pull-request checks.

## Candidate work

Implement the supplied Phase 2 brief. Do not publish the repository. Work on a feature branch and open a pull request into `main` before the deadline.

Complete `MICRO_FRONTEND.md`, `PERFORMANCE.md`, `AI_USAGE.md`, and the pull-request template.

Use [`docs/dashboard-wireframe.svg`](docs/dashboard-wireframe.svg) as layout intent, not as a pixel-perfect target.

Additional dependencies must be justified and cannot replace NgRx, D3, Storybook, Tailwind, or the required UI implementation.
