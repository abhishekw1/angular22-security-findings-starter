import {
  signalStore,
  withState,
  withMethods,
  patchState,
  withHooks,
  withComputed,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import {
  Finding,
  FindingDto,
  FindingStatus,
  FindingStreamMessage,
  Severity,
  Sort,
} from '../core/finding.models';
import { MockFindingsService } from '../core/mock-findings.service';
import { computed, inject } from '@angular/core';
import { catchError, map, of, pipe, switchMap, tap } from 'rxjs';

type FindingMap = Record<string, Finding | FindingDto>;

interface FindingsState {
  findingsMap: FindingMap;
  isLoading: boolean;
  loadError: string | null;
  streamStatus: 'disconnected' | 'connected' | 'reconnecting' | 'error';
  streamErrorMessgae: string | null;
  filterByTitle: string | null;
  filterBySeverity: Severity | null;
  filterByFindingStatus: FindingStatus | null;
  filterBySort: 'severity' | 'updatedAt' | null;
}

const initialState: FindingsState = {
  findingsMap: {},
  isLoading: true,
  loadError: null,
  streamStatus: 'disconnected',
  streamErrorMessgae: null,
  filterByTitle: null,
  filterBySeverity: null,
  filterByFindingStatus: null,
  filterBySort: null,
};

const severityWeights: Record<Severity, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

export const FindingsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    severityCount: computed(() =>
      (Object.values(store.findingsMap()) as Finding[]).reduce(
        (acc, dto) => {
          acc[dto.severity] += 1;
          return acc;
        },
        { critical: 0, high: 0, medium: 0, low: 0 },
      ),
    ),
    filteredFindings: computed(() => {
      let findingsArray = Object.values(store.findingsMap()) as Finding[];

      const term = store.filterByTitle()?.trim().toLowerCase();
      const severityFilter = store.filterBySeverity();
      const statusFilter = store.filterByFindingStatus();
      const sortOption = store.filterBySort();

      if (term) {
        findingsArray = findingsArray.filter((finding) =>
          finding.title.toLowerCase().includes(term),
        );
      }

      if (severityFilter) {
        findingsArray = findingsArray.filter((finding) => finding.severity === severityFilter);
      }

      if (statusFilter) {
        findingsArray = findingsArray.filter((finding) => finding.status === statusFilter);
      }

      if (sortOption === 'severity') {
        findingsArray.sort((a, b) => severityWeights[b.severity] - severityWeights[a.severity]);
      } else if (sortOption === 'updatedAt') {
        findingsArray.sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );
      }

      return findingsArray;
    }),
  })),
  withMethods((store, findingsService = inject(MockFindingsService)) => ({
    updateTitleFilter(term: string) {
      patchState(store, { filterByTitle: term });
    },
    updateSeverityFilter(severity: Severity | null) {
      patchState(store, { filterBySeverity: severity });
    },
    updateStatusFilter(status: FindingStatus | null) {
      patchState(store, { filterByFindingStatus: status });
    },
    updateSort(sort: Sort | null) {
      patchState(store, { filterBySort: sort });
    },
    clearFilters() {
      patchState(store, {
        filterByTitle: '',
        filterBySeverity: null,
        filterByFindingStatus: null,
        filterBySort: null,
      });
    },
    loadFindingsMethod: rxMethod<void>(
      pipe(
        switchMap(() => {
          return findingsService.loadFindings().pipe(
            map((response) => {
              if (!response || !Array.isArray(response)) {
                return {} as FindingMap;
              }
              return (response as Finding[]).reduce((acc, dto) => {
                acc[dto.id] = dto;
                return acc;
              }, {} as FindingMap);
            }),
            tap((findingMapRes: FindingMap) => {
              patchState(store, {
                findingsMap: findingMapRes,
                isLoading: false,
                loadError: null,
              });
            }),
            catchError((error) => {
              const errorMessage =
                typeof error === 'string'
                  ? error
                  : error?.message || String(error) || 'Failed to load findings';
              patchState(store, {
                loadError: errorMessage,
                isLoading: false,
              });
              return of({});
            }),
          );
        }),
      ),
    ),
    connectFindingEventsMethod: rxMethod<void>(
      pipe(
        switchMap(() => {
          return findingsService.connectFindingEvents().pipe(
            tap((streamMessage: FindingStreamMessage) => {
              switch (streamMessage.kind) {
                case 'status':
                  patchState(store, {
                    streamStatus: streamMessage.status,
                    streamErrorMessgae: null,
                  });
                  break;
                case 'error':
                  patchState(store, {
                    streamStatus: streamMessage.kind,
                    streamErrorMessgae: streamMessage.message,
                  });
                  break;

                case 'event':
                  const eventObj = streamMessage.event;
                  const currentFindingMap = { ...store.findingsMap() };
                  if (eventObj.type === 'deleted') {
                    delete currentFindingMap[eventObj?.id];
                  } else {
                    currentFindingMap[eventObj.finding.id] = eventObj.finding;
                  }
                  patchState(store, {
                    findingsMap: currentFindingMap,
                  });
                  break;
              }
            }),
          );
        }),
      ),
    ),
  })),
  withHooks({
    onInit(store) {
      store.loadFindingsMethod();
      store.connectFindingEventsMethod();
    },
  }),
);
