import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { List } from './list';
import { Finding } from '../../core/finding.models';

describe('List', () => {
  let component: List;
  let fixture: ComponentFixture<List>;

  const mockFindings: Finding[] = [
    {
      id: 'FIND-101',
      title: 'Remote Code Execution',
      severity: 'critical',
      status: 'open',
      asset: 'auth-service',
      description: 'Test RCE',
      updatedAt: new Date('2026-08-19T10:00:00Z'),
    },
    {
      id: 'FIND-102',
      title: 'SQL Injection',
      severity: 'high',
      status: 'triaged',
      asset: 'api-service',
      description: 'Test SQLi',
      updatedAt: new Date('2026-08-18T10:00:00Z'),
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [List],
    }).compileComponents();

    fixture = TestBed.createComponent(List);
    fixture.componentRef.setInput('findingsArray', mockFindings);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render findings list items', () => {
    const listItems = fixture.nativeElement.querySelectorAll('li');
    expect(listItems.length).toBe(2);
    expect(listItems[0].textContent).toContain('Remote Code Execution');
  });

  it('should emit selected finding on item click', () => {
    const emitSpy = vi.spyOn(component.selectedFindingsEmitter, 'emit');
    component.onSelection(mockFindings[0]);
    expect(emitSpy).toHaveBeenCalledWith(mockFindings[0]);
  });

  it('should display empty state when findingsArray is empty', () => {
    fixture.componentRef.setInput('findingsArray', []);
    fixture.detectChanges();

    expect(component.isEmpty()).toBe(true);
    const emptyText = fixture.nativeElement.querySelector('p');
    expect(emptyText.textContent).toContain('No findings available.');
  });
});
