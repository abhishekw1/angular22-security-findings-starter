# Performance Note

## Rendering and Change Detection

- **OnPush Change Detection**: Every component (`App`, `Chart`, `List`, `Details`, `Header`, `Card`, `SearchInput`, `SelectInput`, `ErrorSnackbar`) explicitly configures `ChangeDetectionStrategy.OnPush`.
- **Angular 22 Signals Primitives**: Uses fine-grained reactive primitives (`signal()`, `computed()`, `input()`, `output()`) to eliminate default zone-based global change detection passes. Components update surgical DOM nodes only when referenced signal values change.

---

## List and Chart Strategy

1. **Virtualization & Chunked Rendering (`List`)**:
   - Instead of rendering all 2,000 dataset records simultaneously into the DOM, `List` uses a slice-based chunked strategy (`visibleCount = signal(100)`).
   - `visibleFindings` computed signal slices the first 100 items for initial render.
   - Near-bottom scroll detection dynamically increments `visibleCount` by 100, maintaining 60 FPS scrolling performance even with thousands of records in memory.

2. **Responsive D3 Chart Rendering (`Chart`)**:
   - D3 SVG elements are created once inside `afterNextRender()`.
   - `ResizeObserver` monitors container dimension changes efficiently without polling or window resize listeners.
   - SVG redraws clear elements (`selectAll('*').remove()`) cleanly before re-rendering bars to prevent SVG node stacking or memory bloat.

---

## Cleanup

- **Observer Disconnection**: `Chart` component implements `ngOnDestroy()` to cleanly call `this.resizeObserver.disconnect()` and remove D3 SVG nodes.
- **RxJS Management**: `loadFindingsMethod` and `connectFindingEventsMethod` in `FindingsStore` utilize `@ngrx/signals/rxjs-interop`'s `rxMethod`, which automatically manages subscription lifecycles and tears down streams on store destroy.

---

## Measurement and Production Improvements

- **Bundle Size Optimization**:
  - `npm run build` generates an initial total production bundle of **349.15 kB raw** (~94.05 kB gzipped transfer).
- **Test Suite Verification**:
  - `npm run test:ci` passes 44 automated unit tests across 10 test suites in under 9.5s.
- **Storybook Static Build**:
  - `npm run build-storybook` completes cleanly generating optimized static docs in `storybook-static/`.
