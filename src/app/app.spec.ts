import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { App } from './app';
import { MockFindingsService } from './core/mock-findings.service';
import { of } from 'rxjs';
import { patchState } from '@ngrx/signals';
import { Finding } from './core/finding.models';

describe('App', () => {
  let mockService: any;

  const mockFindingsList: Finding[] = [
    {
      id: 'FIND-1',
      title: 'SQL Injection Vulnerability',
      severity: 'critical',
      status: 'open',
      asset: 'db.prod.internal',
      description: 'Unsanitized input in query handler.',
      updatedAt: new Date('2026-08-19T10:00:00Z'),
    },
    {
      id: 'FIND-2',
      title: 'Cross-Site Scripting (XSS)',
      severity: 'high',
      status: 'triaged',
      asset: 'web.prod.internal',
      description: 'Reflected XSS in search input parameter.',
      updatedAt: new Date('2026-08-18T10:00:00Z'),
    },
  ];

  beforeEach(async () => {
    mockService = {
      loadFindings: vi.fn().mockReturnValue(of(mockFindingsList)),
      connectFindingEvents: vi.fn().mockReturnValue(of({ kind: 'status', status: 'connected' })),
    };

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: MockFindingsService, useValue: mockService }],
    }).compileComponents();
  });

  it('should create the App component', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the assessment title and subtitle inside header', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const titleElement = fixture.nativeElement.querySelector('#dashboard-title');
    expect(titleElement).toBeTruthy();
    expect(titleElement?.textContent).toContain('Security Findings Dashboard');

    const subtitleElement = fixture.nativeElement.querySelector('header p');
    expect(subtitleElement?.textContent).toContain('Security Operations');
  });

  it('renders error snackbar in the DOM when loadError is present in store', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    // Simulate load error state in store
    patchState(component.store as any, {
      loadError: 'Failed to fetch security findings from server',
      isLoading: false,
    });
    fixture.detectChanges();

    const snackbarElement = fixture.nativeElement.querySelector('app-error-snackbar');
    expect(snackbarElement).toBeTruthy();
    expect(snackbarElement?.textContent).toContain('Failed to fetch security findings from server');
  });

  it('updates title filter when searchInputChange is called', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.searchInputChange('SQL');
    fixture.detectChanges();

    expect(component.store.filterByTitle()).toBe('SQL');
    expect(component.filteredFindings().length).toBe(1);
    expect(component.filteredFindings()[0].id).toBe('FIND-1');
  });

  it('updates severity filter when severitySelected is called', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.severitySelected('high');
    fixture.detectChanges();

    expect(component.store.filterBySeverity()).toBe('high');
    expect(component.filteredFindings().length).toBe(1);
    expect(component.filteredFindings()[0].id).toBe('FIND-2');
  });

  it('clears all active filters when clearFilters is triggered', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.searchInputChange('SQL');
    component.severitySelected('critical');
    fixture.detectChanges();
    expect(component.isFiltersEmpty()).toBe(false);

    component.clearFilters();
    fixture.detectChanges();

    expect(component.isFiltersEmpty()).toBe(true);
    expect(component.filteredFindings().length).toBe(2);
  });
});
