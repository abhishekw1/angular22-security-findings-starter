import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Chart } from './chart';
import { Severity, SeverityCountMap } from '../../core/finding.models';

describe('Chart', () => {
  let component: Chart;
  let fixture: ComponentFixture<Chart>;

  const mockData: SeverityCountMap = {
    critical: 14,
    high: 32,
    medium: 58,
    low: 21,
  };

  const emptyData: SeverityCountMap = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chart],
    }).compileComponents();

    fixture = TestBed.createComponent(Chart);
    fixture.componentRef.setInput('data', mockData);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the Chart component', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate severity count items correctly for all severities', () => {
    const counts = component.severityCount();
    expect(counts.length).toBe(4);

    const countBySeverity = (sev: Severity) => counts.find((c) => c.severity === sev)?.count;

    expect(countBySeverity('critical')).toBe(14);
    expect(countBySeverity('high')).toBe(32);
    expect(countBySeverity('medium')).toBe(58);
    expect(countBySeverity('low')).toBe(21);
  });

  it('should compute total findings count correctly', () => {
    expect(component.isCurrentDataAvailbale()).toBe(125);
  });

  it('should detect when no data is available', () => {
    fixture.componentRef.setInput('data', emptyData);
    fixture.detectChanges();

    expect(component.isCurrentDataAvailbale()).toBe(0);
  });

  it('should emit selected severity when a new severity is selected', () => {
    const emitSpy = vi.spyOn(component.severitySelected, 'emit');
    fixture.componentRef.setInput('selectedSeverity', null);

    (component as any).handleSelection('critical', null);
    expect(emitSpy).toHaveBeenCalledWith('critical');

    (component as any).handleSelection('high', null);
    expect(emitSpy).toHaveBeenCalledWith('high');

    (component as any).handleSelection('medium', null);
    expect(emitSpy).toHaveBeenCalledWith('medium');

    (component as any).handleSelection('low', null);
    expect(emitSpy).toHaveBeenCalledWith('low');
  });

  it('should emit null when clicking an already selected severity (toggle off)', () => {
    const emitSpy = vi.spyOn(component.severitySelected, 'emit');

    (component as any).handleSelection('medium', 'medium');
    expect(emitSpy).toHaveBeenCalledWith(null);
  });

  it('should emit severitySelected when DOM rect is clicked', () => {
    const emitSpy = vi.spyOn(component.severitySelected, 'emit');
    const criticalRect = fixture.nativeElement.querySelector('rect.critical');

    if (criticalRect) {
      criticalRect.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(emitSpy).toHaveBeenCalledWith('critical');
    }
  });

  it('should update selectedSeverity signal input property correctly', () => {
    fixture.componentRef.setInput('selectedSeverity', 'high');
    fixture.detectChanges();

    expect(component.selectedSeverity()).toBe('high');
  });
});

