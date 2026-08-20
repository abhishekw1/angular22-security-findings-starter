# Micro-frontend Architecture Note

## Proposed Boundary

The application architecture is decomposed into modular micro-frontends and shared design primitives to promote scalability, independent team velocity, and seamless extensibility:

1. **Shared UI Component Library (`@security-platform/ui-components`)**:
   - Contains all reusable primitive components (`Card`, `Header`, `SearchInput`, `SelectInput`, `ErrorSnackbar`).
   - Published as an internal design system package so all micro-frontends maintain a unified visual language and accessible UI behaviors.

2. **List & Details MFE (`@security-platform/mfe-findings-details`)**:
   - Dedicated micro-frontend rendering the findings list and deep vulnerability inspection pane.
   - Can be rendered standalone on a dedicated `/findings` page view for enhanced screen real-estate, deeper investigation focus, and optimized tabular workflows.

3. **Chart & Analytics MFE (`@security-platform/mfe-analytics`)**:
   - Independent visualization micro-frontend housing the D3 severity distribution chart.
   - Deployed separately so future analytics components (e.g., trend charts over time, risk score heatmaps, compliance metrics) can be added or updated without touching or disrupting the Shell container or List & Details MFE workflows.

4. **Shell / Portal Container (`@security-platform/shell`)**:
   - Orchestrates layout, authentication, top-level navigation, and lazy-loads remote micro-frontends dynamically.

---

## Routing and Communication

1. **Shared Facade Pattern (`FindingsFacadeService`)**:
   - Replaces ad-hoc DOM custom events with a unified **Shared Store / Facade Service** (`FindingsFacadeService` / `SharedFindingsStore`) shared across the Shell and remote MFEs.
   - Implements the **Facade Pattern** to expose a simple, reactive API (`filteredFindings`, `severityCount`, `selectedFinding`, `updateSeverityFilter()`, `updateTitleFilter()`, `selectFinding()`).
   - Automatically synchronizes real-time SSE event stream updates and state changes seamlessly across all micro-frontends.

2. **Routing Architecture**:
   - **Shell Router**: Configured with dynamic route definitions using Angular Router / Module Federation:
     - `/dashboard`: Combines Chart MFE and List & Details MFE into a single unified workspace view.
     - `/findings`: Renders List & Details MFE in dedicated full-page view for deep investigation.
     - `/analytics`: Renders Chart & Analytics MFE with expanded interactive charts.
   - **Cross-MFE Deep-Linking**: Selecting a bar in the Chart MFE invokes `findingsFacade.updateSeverityFilter('critical')` and navigates smoothly to `/findings` with pre-filtered state via the Shared Facade.

---

## Shared Dependencies

To optimize bundle sizes and prevent duplicate framework loading:

- **Shared Singletons**: `@angular/core`, `@angular/common`, `@angular/router`, `rxjs`, `@ngrx/signals`, and `tailwindcss` are configured as singleton dependencies in Module Federation.
- **Shared Domain & Facade**: `@security-platform/domain` (models) and `@security-platform/findings-facade` are shared across MFE runtimes.
- **Isolated Vendor Assets**: D3.js is scoped within the Chart & Analytics MFE to avoid leaking visualization dependencies to non-chart micro-frontends.

---

## Deployment, Compatibility, and Fallback

1. **Independent CI/CD Pipelines**:
   - Each MFE (`mfe-analytics`, `mfe-findings-details`, `ui-components`, `shell`) is built, versioned, and deployed independently to CDN artifact storage.

2. **Resilient Fallback Strategy**:
   - **MFE Isolation Fallback**: If `mfe-analytics` fails to load, the Shell gracefully renders a fallback error tile while `mfe-findings-details` remains fully operational.
   - **Network & Stream Interruption**: Built-in `ErrorSnackbar` and stream status indicators notify users when API or SSE connectivity is interrupted, allowing quick retries without breaking shell layout context.
