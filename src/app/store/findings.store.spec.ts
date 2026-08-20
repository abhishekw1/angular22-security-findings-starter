import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { FindingsStore } from './findings.store';
import { MockFindingsService } from '../core/mock-findings.service';
import { of } from 'rxjs';
import { Finding } from '../core/finding.models';

describe('FindingsStore', () => {
  let store: InstanceType<typeof FindingsStore>;
  let mockService: any;

  const mockFindingsList: Finding[] = [
    {
      id: 'FIND-1',
      title: 'SQL Injection',
      severity: 'critical',
      status: 'open',
      asset: 'db.prod',
      description: 'Critical SQLi',
      updatedAt: new Date('2026-08-19T10:00:00Z'),
    },
    {
      id: 'FIND-2',
      title: 'XSS Attack',
      severity: 'high',
      status: 'triaged',
      asset: 'web.prod',
      description: 'High XSS',
      updatedAt: new Date('2026-08-18T10:00:00Z'),
    },
    {
      id: 'FIND-3',
      title: 'Missing CSRF Token',
      severity: 'medium',
      status: 'resolved',
      asset: 'api.prod',
      description: 'Medium CSRF',
      updatedAt: new Date('2026-08-17T10:00:00Z'),
    },
  ];

  beforeEach(() => {
    mockService = {
      loadFindings: vi.fn().mockReturnValue(of(mockFindingsList)),
      connectFindingEvents: vi.fn().mockReturnValue(of({ kind: 'status', status: 'connected' })),
    };

    TestBed.configureTestingModule({
      providers: [
        FindingsStore,
        { provide: MockFindingsService, useValue: mockService },
      ],
    });

    store = TestBed.inject(FindingsStore);
  });

  it('should initialize with loaded findings', () => {
    expect(store.isLoading()).toBe(false);
    expect(store.streamStatus()).toBe('connected');
    expect(Object.keys(store.findingsMap()).length).toBe(3);
  });

  it('should compute severity counts correctly', () => {
    const counts = store.severityCount();
    expect(counts.critical).toBe(1);
    expect(counts.high).toBe(1);
    expect(counts.medium).toBe(1);
    expect(counts.low).toBe(0);
  });

  it('should filter findings by title', () => {
    store.updateTitleFilter('SQL');
    expect(store.filteredFindings().length).toBe(1);
    expect(store.filteredFindings()[0].id).toBe('FIND-1');
  });

  it('should filter findings by severity', () => {
    store.updateSeverityFilter('high');
    expect(store.filteredFindings().length).toBe(1);
    expect(store.filteredFindings()[0].id).toBe('FIND-2');
  });

  it('should filter findings by status', () => {
    store.updateStatusFilter('resolved');
    expect(store.filteredFindings().length).toBe(1);
    expect(store.filteredFindings()[0].id).toBe('FIND-3');
  });

  it('should sort findings by severity', () => {
    store.updateSort('severity');
    const sorted = store.filteredFindings();
    expect(sorted[0].severity).toBe('critical');
    expect(sorted[1].severity).toBe('high');
    expect(sorted[2].severity).toBe('medium');
  });

  it('should sort findings by updatedAt', () => {
    store.updateSort('updatedAt');
    const sorted = store.filteredFindings();
    expect(sorted[0].id).toBe('FIND-1');
    expect(sorted[2].id).toBe('FIND-3');
  });

  it('should clear all filters when clearFilters is called', () => {
    store.updateTitleFilter('SQL');
    store.updateSeverityFilter('critical');
    store.updateStatusFilter('open');
    store.updateSort('severity');

    store.clearFilters();

    expect(store.filterByTitle()).toBe('');
    expect(store.filterBySeverity()).toBe(null);
    expect(store.filterByFindingStatus()).toBe(null);
    expect(store.filterBySort()).toBe(null);
    expect(store.filteredFindings().length).toBe(3);
  });
});
