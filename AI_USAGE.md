# AI Usage Disclosure

## Tools and Models

- **AI Assistant**: Web-based AI Assistant & Antigravity AI Coding Assistant powered by Gemini 3.6 Flash.

---

## Tasks and Representative Prompts

### 1. Architecture Planning & Component Hierarchy Design
- *Representative Prompt*: `"Help plan the architecture for an Angular 22 Security Findings Dashboard using NgRx SignalStore, D3.js, and standalone components. Define the component breakdown and state management strategy."`
- *Details & Resolution*: Leveraged AI for initial architectural planning, breaking down the application into single-responsibility standalone components (`Header`, `Card`, `SearchInput`, `SelectInput`, `Chart`, `List`, `Details`, `ErrorSnackbar`). Designed `FindingsStore` as a reactive `signalStore` managing record maps, filtering, sorting, infinite scrolling data, and real-time SSE stream events.

### 2. Component Structure Creation & Angular 22 Signals Integration
- *Representative Prompt*: `"Design standalone Angular 22 components using modern Signals primitives (input(), output(), computed(), effect()) for reactive data flow without Zone.js change detection overhead."`
- *Details & Resolution*: Utilized AI guidance to build clean, reactive component templates and classes. Integrated `computed()` signals for filtered findings and severity counts, `input.required()` for type-safe props, and `afterNextRender()` for DOM-safe initializations.

### 3. Isolated Storybook Story Authoring
- *Representative Prompt*: `"Create Storybook stories (*.stories.ts) for isolated component testing across visual states (default, active selection, empty data, error fallback) and accessibility previewing."`
- *Details & Resolution*: Used AI to draft comprehensive Storybook story files (`*.stories.ts`) for `Chart`, `Card`, `Header`, `List`, `Details`, `SearchInput`, `SelectInput`, and `ErrorSnackbar`. Enabled visual isolation testing and UI state verification independently of the backend API.

### 4. Unit Test Suite Authoring (Vitest & jsdom)
- *Representative Prompt*: `"Author comprehensive unit test suites using Vitest and @angular/core/testing for signal stores, component outputs, DOM event triggers, and jsdom compatibility."`
- *Details & Resolution*: Built 44 unit tests across 10 test suites covering store method invocations, filter resetting, D3 SVG bar clicks, signal computations, and jsdom compatibility fixes (such as optional chaining for `scrollIntoView?.()`).

### 5. Debugging, RxJS Stream Optimization & Accessibility
- *Representative Prompt*: `"Diagnose RxJS stream catchError ordering issues, resolve D3 initial render race conditions, and fix Angular ESLint template accessibility rules."`
- *Details & Resolution*: Partnered with AI to identify an RxJS operator sequence bug in `FindingsStore`, resolve layout race conditions in `Chart` using `afterNextRender()` and `ResizeObserver`, and satisfy `@angular-eslint/template/click-events-have-key-events` by adding keyboard event handlers in `list.html`.

---

## Influenced Files or Code Areas

- **Store**: `src/app/store/findings.store.ts`, `src/app/store/findings.store.spec.ts`
- **Chart**: `src/app/components/chart/chart.ts`, `src/app/components/chart/chart.spec.ts`, `src/app/components/chart/chart.stories.ts`
- **Details**: `src/app/components/details/details.ts`, `src/app/components/details/details.spec.ts`, `src/app/components/details/deatils.stories.ts`
- **List**: `src/app/components/list/list.ts`, `src/app/components/list/list.html`, `src/app/components/list/list.spec.ts`, `src/app/components/list/list.stories.ts`
- **ErrorSnackbar**: `src/app/components/error-snackbar/*` (all 5 component files)
- **Header, Card, SearchInput, SelectInput**: Components, specs, and story files across `src/app/components/`
- **App**: `src/app/app.ts`, `src/app/app.html`, `src/app/app.spec.ts`

---

## Problems Found and Verification Performed

1. **RxJS `catchError` Stream Bug**:
   - Discovered that placing `catchError` before success `map` operators caused `loadError` to be overwritten back to `null` immediately. Corrected operator chain order in `FindingsStore`.
2. **Initial D3 Chart Render Race Condition**:
   - Identified race condition between `effect()` and `afterNextRender()`. Solved by executing initial `drawChart()` directly after SVG creation inside `afterNextRender()`.
3. **Empirical Verification Results**:
   - `npm run lint`: **0 errors**
   - `npm run test:ci`: **44 tests passing** across 10 test suites
   - `npm run build`: **0 compilation errors**, initial bundle ~94 kB gzipped
   - `npm run build-storybook`: **Completed successfully**
