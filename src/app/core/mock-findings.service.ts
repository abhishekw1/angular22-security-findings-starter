import { Injectable } from '@angular/core';
import { concat, delay, from, map, Observable, of } from 'rxjs';
import { ASSESSMENT_SEED } from './assessment.config';
import { FindingDto, FindingEventDto, FindingStreamMessage } from './finding.models';

const severities = ['critical', 'high', 'medium', 'low'] as const;
const statuses = ['open', 'triaged', 'resolved'] as const;

@Injectable({ providedIn: 'root' })
export class MockFindingsService {
  loadFindings(): Observable<unknown> {
    return of(generateFindings(ASSESSMENT_SEED, 2_000)).pipe(delay(250));
  }

  connectFindingEvents(): Observable<FindingStreamMessage> {
    const eventMessages = from(buildEvents(ASSESSMENT_SEED + 17)).pipe(
      map((event) => ({ kind: 'event', event }) as const),
      delay(650),
    );

    return concat(
      of({ kind: 'status', status: 'connected' } as const),
      eventMessages,
      of({ kind: 'error', message: 'Simulated stream interruption' } as const),
      of({ kind: 'status', status: 'reconnecting' } as const).pipe(delay(700)),
      of({ kind: 'status', status: 'connected' } as const).pipe(delay(700)),
    );
  }
}

function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

function generateFindings(seed: number, count: number): FindingDto[] {
  const random = createRandom(seed);
  const nouns = ['Credential exposure', 'Outdated dependency', 'Suspicious process', 'Open port', 'Weak policy'];

  return Array.from({ length: count }, (_, index) => ({
    id: `F-${String(index + 1).padStart(5, '0')}`,
    title: `${nouns[Math.floor(random() * nouns.length)]} ${index + 1}`,
    severity: severities[Math.floor(random() * severities.length)],
    status: statuses[Math.floor(random() * statuses.length)],
    asset: `asset-${Math.floor(random() * 250) + 1}`,
    description: index % 11 === 0 ? undefined : `Investigation context for finding ${index + 1}.`,
    updatedAt: new Date(Date.UTC(2026, 6, 1 + (index % 28), index % 24)).toISOString(),
  }));
}

function buildEvents(seed: number): FindingEventDto[] {
  const random = createRandom(seed);
  const updated: FindingDto = {
    id: 'F-00010',
    title: 'Updated suspicious process 10',
    severity: 'critical',
    status: 'triaged',
    asset: 'asset-10',
    description: 'Updated by the simulated stream.',
    updatedAt: new Date(Date.UTC(2026, 6, 29, 12)).toISOString(),
  };
  const created: FindingDto = {
    id: `F-NEW-${Math.floor(random() * 10_000)}`,
    title: 'New exposed administrative endpoint',
    severity: 'high',
    status: 'open',
    asset: 'asset-new',
    description: 'Created by the simulated stream.',
    updatedAt: new Date(Date.UTC(2026, 6, 29, 13)).toISOString(),
  };

  return [
    { type: 'updated', finding: updated },
    { type: 'created', finding: created },
    { type: 'created', finding: created },
    { type: 'deleted', id: 'F-00025' },
  ];
}
