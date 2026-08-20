# Security Findings Dashboard - Candidate Implementation

This repository contains the candidate implementation for Phase 2 of the Senior UI Developer assessment (Security Findings Dashboard). Built with Angular 22, NgRx SignalStore, D3.js, Tailwind CSS, and Storybook.

---

## 🚀 Environment & Tech Stack

- **Framework**: Angular 22 (Signals, `input()`, `output()`, `computed()`, `effect()`, `afterNextRender()`)
- **State Management**: `@ngrx/signals` 22.0.0-beta.0 (`FindingsStore` using `signalStore`, `withState`, `withComputed`, `withMethods`, `rxMethod`)
- **Visualization**: D3.js v7 for responsive SVG bar chart rendering
- **Styling**: Tailwind CSS v4 with dark mode & glassmorphism aesthetics
- **Testing**: Vitest (`ng test --watch=false` / `npm run test:ci`)
- **Component Documentation**: Storybook v10 (`npm run build-storybook`)
- **Node Environment**: Node.js 24 LTS / npm 11.17.0

---

## 🛠️ Architecture Overview

The application is structured into reactive, decoupled, single-responsibility components:

- **`FindingsStore` (`src/app/store/findings.store.ts`)**:
  Centralized reactive state store managing finding records, filters (title search, severity, status, sorting), loading/error states, and real-time SSE event updates.
- **`Header` (`src/app/components/header/`)**:
  Displays stream connectivity status badges (`connected`, `reconnecting`, `error`) and stream error messages.
- **`Chart` (`src/app/components/chart/`)**:
  Interactive D3 bar chart rendering severity distribution (`critical`, `high`, `medium`, `low`) with click-to-filter support and `ResizeObserver` responsiveness.
- **`List` (`src/app/components/list/`)**:
  Infinite-scroll virtualized list displaying findings with severity badges, formatted timestamps, and keyboard accessibility support.
- **`Details` (`src/app/components/details/`)**:
  Detailed inspector pane showing full vulnerability details for the selected finding with smooth scroll positioning.
- **`ErrorSnackbar` (`src/app/components/error-snackbar/`)**:
  Top-centered floating toast notification for displaying API load errors with a quick dismiss action.
- **`Card`, `SearchInput`, `SelectInput`**:
  Reusable design system primitives for dashboard filters and layout cards.

---

## 📜 Commands & Verification

### Development Server
```bash
npm start
```
Starts local Angular development server on `http://localhost:4200`.

### Verification Suite
```bash
# 1. ESLint Check
npm run lint

# 2. Unit Tests (44 tests passing)
npm run test:ci

# 3. Production Application Build
npm run build

# 4. Storybook Static Build
npm run build-storybook
```
