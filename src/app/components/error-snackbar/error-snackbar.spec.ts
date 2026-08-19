import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { ErrorSnackbar } from './error-snackbar';

describe('ErrorSnackbar', () => {
  let component: ErrorSnackbar;
  let fixture: ComponentFixture<ErrorSnackbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorSnackbar],
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorSnackbar);
    fixture.componentRef.setInput('error', 'Failed to fetch findings');
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display error message', () => {
    expect(fixture.nativeElement.textContent).toContain('Failed to fetch findings');
  });

  it('should hide snackbar when dismiss button is clicked', () => {
    const dismissBtn = fixture.nativeElement.querySelector('button[aria-label="Dismiss error notification"]');
    dismissBtn?.click();
    fixture.detectChanges();
    expect(component.isDismissed()).toBe(true);
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });
});
