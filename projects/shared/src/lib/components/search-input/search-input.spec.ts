import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SearchInput } from './search-input';

describe('SearchInput', () => {
  let component: SearchInput;
  let fixture: ComponentFixture<SearchInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchInput],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render search input field', () => {
    const inputEl = fixture.nativeElement.querySelector('input[type="search"]');
    expect(inputEl).toBeTruthy();
  });

  it('should emit searchChange on user input', () => {
    const emitSpy = vi.spyOn(component.searchChange, 'emit');
    const event = { target: { value: 'SQL Injection' } } as unknown as Event;

    component.onInput(event);

    expect(emitSpy).toHaveBeenCalledWith('SQL Injection');
  });

  it('should clear input value when clearSelection is set to true', () => {
    const inputEl = fixture.nativeElement.querySelector('input');
    inputEl.value = 'Existing Search';

    fixture.componentRef.setInput('clearSelection', true);
    fixture.detectChanges();

    expect(inputEl.value).toBe('');
  });
});
