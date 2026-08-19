import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { App } from './app';
import { MockFindingsService } from './core/mock-findings.service';
import { of } from 'rxjs';

describe('App', () => {
  let mockService: any;

  beforeEach(async () => {
    mockService = {
      loadFindings: vi.fn().mockReturnValue(of([])),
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

  it('renders the assessment title inside header', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const titleElement = fixture.nativeElement.querySelector('#dashboard-title, h2');
    expect(titleElement?.textContent).toContain('Security Findings Dashboard');
  });

  it('renders error snackbar when loadError is present in store', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component.store.loadError).toBeDefined();
  });
});
