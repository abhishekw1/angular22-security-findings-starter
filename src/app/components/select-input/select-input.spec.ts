import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SelectInput } from './select-input';
import { SelectOption } from '../../core/finding.models';

describe('SelectInput', () => {
  let component: SelectInput;
  let fixture: ComponentFixture<SelectInput>;

  const mockOptions: SelectOption[] = [
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectInput],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectInput);
    fixture.componentRef.setInput('label', 'Severity');
    fixture.componentRef.setInput('options', mockOptions);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render options in select element', () => {
    const select = fixture.nativeElement.querySelector('select');
    expect(select).toBeTruthy();
    const options = fixture.nativeElement.querySelectorAll('option');
    expect(options.length).toBe(3);
  });

  it('should emit selectedOption on change', () => {
    const emitSpy = vi.spyOn(component.selectedOption, 'emit');
    const event = { target: { value: 'critical' } } as unknown as Event;

    component.onSelectionChange(event);

    expect(emitSpy).toHaveBeenCalledWith(mockOptions[0]);
  });
});
