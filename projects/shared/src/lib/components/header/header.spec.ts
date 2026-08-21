import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    fixture.componentRef.setInput('streamStatus', 'connected');
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the header element', () => {
    const header = fixture.nativeElement.querySelector('header');
    expect(header).toBeTruthy();
  });

  it('should display the correct dashboard title', () => {
    const heading = fixture.nativeElement.querySelector('#dashboard-title');
    expect(heading.textContent.trim()).toBe('Security Findings Dashboard');
  });

  it('should display Security Operations supporting text', () => {
    const text = fixture.nativeElement.querySelector('header p');
    expect(text.textContent.trim()).toBe('Security Operations');
  });

  it('should display "Live" badge when streamStatus is connected', () => {
    fixture.componentRef.setInput('streamStatus', 'connected');
    fixture.detectChanges();
    expect(component.statusLabel()).toBe('Live');
  });

  it('should display "Reconnecting…" badge when streamStatus is reconnecting', () => {
    fixture.componentRef.setInput('streamStatus', 'reconnecting');
    fixture.detectChanges();
    expect(component.statusLabel()).toBe('Reconnecting…');
  });

  it('should display "Connection Error" badge when streamStatus is error', () => {
    fixture.componentRef.setInput('streamStatus', 'error');
    fixture.componentRef.setInput('streamErrorMessage', 'Network Failed');
    fixture.detectChanges();
    expect(component.statusLabel()).toBe('Connection Error');
  });
});
