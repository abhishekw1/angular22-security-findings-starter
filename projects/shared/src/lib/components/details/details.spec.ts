import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { Details } from './details';
import { Finding } from '../../core/finding.models';

describe('Details', () => {
  let component: Details;
  let fixture: ComponentFixture<Details>;

  const mockFinding: Finding = {
    id: 'FIND-101',
    title: 'Remote Code Execution',
    severity: 'critical',
    status: 'open',
    asset: 'auth-service.prod.net',
    description: 'Unauthenticated RCE vulnerability in input parser.',
    updatedAt: new Date('2026-08-19T14:30:00Z'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Details],
    }).compileComponents();

    fixture = TestBed.createComponent(Details);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display empty state when finding is null', () => {
    expect(fixture.nativeElement.textContent).toContain('No finding selected');
  });

  it('should display finding details when finding input is provided', () => {
    fixture.componentRef.setInput('finding', mockFinding);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Remote Code Execution');
    expect(fixture.nativeElement.textContent).toContain('FIND-101');
    expect(fixture.nativeElement.textContent).toContain('auth-service.prod.net');
    expect(fixture.nativeElement.textContent).toContain('critical');
  });
});
