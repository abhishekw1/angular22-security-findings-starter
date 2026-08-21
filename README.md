# Security Findings Dashboard - Micro-frontend Architecture

This repository contains the completed Micro-frontend (MFE) implementation for the Security Findings Dashboard built with **Angular 22**, **@angular-architects/native-federation**, **@ngrx/signals**, **D3.js**, **Tailwind CSS v4**, and **Storybook v10**.

---

## 🚀 Micro-frontend (MFE) Architecture

The application uses **Native Federation** to split functionality into independently buildable, deployable, and scalable projects:

```
angular22-security-findings-starter/
├── projects/
│   ├── dashboard/          # Host / Shell Container (Port 4200)
│   ├── analytics/          # Remote MFE: D3 Severity Chart (Port 4201)
│   ├── findings/           # Remote MFE: Findings List & Details (Port 4202)
│   └── shared/             # Shared Component Library & DashboardStore (@shared)
```

### 1. Host / Shell Application (`projects/dashboard`)
- Serves as the main entry portal (`http://localhost:4200`).
- Houses the filter bar (`app-header`, `app-search-input`, `app-select-input`).
- Dynamically loads remotes at runtime via `loadRemoteModule()` from `@angular-architects/native-federation`:
  - `analytics` exposed component from `http://localhost:4201/remoteEntry.mjs`
  - `findings` exposed component from `http://localhost:4202/remoteEntry.mjs`

### 2. Analytics Remote MFE (`projects/analytics`)
- Runs independently on `http://localhost:4201`.
- Exposes `./Component` via `federation.config.mjs`.
- Renders the interactive D3.js severity distribution bar chart with click-to-filter support.

### 3. Findings Remote MFE (`projects/findings`)
- Runs independently on `http://localhost:4202`.
- Exposes `./Component` via `federation.config.mjs`.
- Renders the virtualized findings list and detailed vulnerability inspection view.

### 4. Shared UI & State Library (`projects/shared`)
- Imported in projects as `@shared`.
- Contains reusable UI primitives: `Header`, `ErrorSnackbar`, `Card`, `List`, `Details`, `SearchInput`, `SelectInput`.
- Houses the centralized `DashboardStore` (`projects/shared/src/lib/store/dashboard.store.ts`) for cross-MFE reactive state synchronization.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: Angular 22 (Signals, `input()`, `output()`, `computed()`, `effect()`, `viewChild()`)
- **Micro-frontend Architecture**: `@angular-architects/native-federation` v22
- **State Management**: `@ngrx/signals` 22 (`DashboardStore` with `withState`, `withComputed`, `withMethods`)
- **Visualization**: D3.js v7 for responsive SVG bar chart rendering
- **Styling**: Tailwind CSS v4 with dark mode & glassmorphism aesthetics
- **Documentation**: Storybook v10 (`ng run shared:storybook`)
- **Unit Testing**: Vitest & `@angular/build:unit-test`

---

## 📜 Development & Running Commands

### 1. Run Micro-frontend Remotes & Shell
To run the full micro-frontend setup locally:

```bash
# Terminal 1: Start Analytics Remote (Port 4201)
npm run start:analytics

# Terminal 2: Start Findings Remote (Port 4202)
npm run start:findings

# Terminal 3: Start Dashboard Shell (Port 4200)
ng serve dashboard
```

*(Or run `npm run start-all` to start analytics and findings remotes concurrently).*

### 2. Storybook Documentation
To launch Storybook for the shared UI component library:

```bash
npm run storybook
```
Runs Storybook on `http://localhost:6006`.

### 3. Build & Test Commands

```bash
# Run unit tests across projects
npm test

# Lint projects
npm run lint

# Build remotes
npm run build-all

# Build dashboard shell
ng build dashboard
```
