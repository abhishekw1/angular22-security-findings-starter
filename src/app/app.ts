import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Header } from './components/header/header';
import { Card } from './components/card/card';
import { SearchInput } from './components/search-input/search-input';
import { SelectInput } from './components/select-input/select-input';
import {
  Finding,
  FINDING_STATUS_OPTIONS,
  Severity,
  SEVERITY_OPTIONS,
  SORT_OPTIONS,
} from './core/finding.models';
import { Chart } from './components/chart/chart';
import { FindingsStore } from './store/findings.store';
import { List } from './components/list/list';
import { Details } from './components/details/details';
import { ErrorSnackbar } from './components/error-snackbar/error-snackbar';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Header, Card, SearchInput, SelectInput, Chart, List, Details, ErrorSnackbar],
})
export class App {
  skeletonRows = Array.from({ length: 6 });
  severityOptions = signal(SEVERITY_OPTIONS);
  findingStatusOptions = signal(FINDING_STATUS_OPTIONS);
  sortOptions = signal(SORT_OPTIONS);

  store = inject(FindingsStore);
  filteredFindings = this.store.filteredFindings;
  chartData = this.store.severityCount;
  selectedFindings!: Finding;
  isFiltersEmpty = computed(() => {
    const term = this.store.filterByTitle();
    const severityFilter = this.store.filterBySeverity();
    const statusFilter = this.store.filterByFindingStatus();
    const sortOption = this.store.filterBySort();
    return !(term || severityFilter || statusFilter || sortOption);
  });
  constructor() {
    effect(() => {
      console.log(this.store.loadError());
    });
  }
  searchInputChange(title: string) {
    this.store.updateTitleFilter(title);
  }
  selectedOption(option: any, type: string) {
    if (type === 'Severity') {
      this.store.updateSeverityFilter(option.value);
    }
    if (type === 'Status') {
      this.store.updateStatusFilter(option.value);
    }
    if (type === 'Sort') {
      this.store.updateSort(option.value);
    }
  }
  severitySelected(severity: Severity | null) {
    if (severity) {
      this.store.updateSeverityFilter(severity);
    } else {
      this.store.updateSeverityFilter(null);
    }
  }

  clearFilters() {
    this.store.clearFilters();
  }

  onSelection(sFinding: Finding) {
    this.selectedFindings = sFinding;
  }
}
