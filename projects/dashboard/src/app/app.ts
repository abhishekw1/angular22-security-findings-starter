import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { Header, ErrorSnackbar, Card, SearchInput, SelectInput, DashboardStore } from '@shared';
import {
  Finding,
  FINDING_STATUS_OPTIONS,
  Severity,
  SEVERITY_OPTIONS,
  SORT_OPTIONS,
} from '@shared';
import { loadRemoteModule } from '@angular-architects/native-federation';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Header, ErrorSnackbar, Card, SearchInput, SelectInput],
})
export class App implements AfterViewInit {
  analyticsRef = viewChild.required('analyticsRef', { read: ViewContainerRef });
  findingsRef = viewChild.required('findingsRef', { read: ViewContainerRef });

  severityOptions = signal(SEVERITY_OPTIONS);
  findingStatusOptions = signal(FINDING_STATUS_OPTIONS);
  sortOptions = signal(SORT_OPTIONS);

  store = inject(DashboardStore);
  isFiltersEmpty = computed(() => {
    const term = this.store.filterByTitle();
    const severityFilter = this.store.filterBySeverity();
    const statusFilter = this.store.filterByFindingStatus();
    const sortOption = this.store.filterBySort();
    return !(term || severityFilter || statusFilter || sortOption);
  });

  async ngAfterViewInit() {
    this.analyticsRef().clear();
    const AnalyticsComponent = await loadRemoteModule({
      remoteEntry: 'http://localhost:4201/remoteEntry.mjs',
      remoteName: 'analytics',
      exposedModule: './Component',
    }).then(m => m.App);
    this.analyticsRef().createComponent(AnalyticsComponent);
    this.findingsRef().clear();
    const FindingsComponent = await loadRemoteModule({
      remoteEntry: 'http://localhost:4201/remoteEntry.mjs',
      remoteName: 'findings',
      exposedModule: './Component',
    }).then(m => m.App);
    this.findingsRef().createComponent(FindingsComponent);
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


  clearFilters() {
    this.store.clearFilters();
  }

}
