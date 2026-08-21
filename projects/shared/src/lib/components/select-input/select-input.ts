import { Component, effect, ElementRef, input, output, viewChild } from '@angular/core';
import { SelectOption } from '../../core/finding.models';

@Component({
  selector: 'app-select-input',
  imports: [],
  templateUrl: './select-input.html',
  styleUrl: './select-input.css',
})
export class SelectInput {
  label = input.required<string>();
  options = input.required<SelectOption[]>();
  clearSelection = input<boolean>(false);
  selectedOption = output<SelectOption>();
  selectRef = viewChild<ElementRef<HTMLSelectElement>>('select');

  constructor() {
    effect(() => {
      if (this.clearSelection()) {
        const select = this.selectRef();
        if (select) {
          select.nativeElement.selectedIndex = 0;
        }
      }
    });
  }

  onSelectionChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const selected = this.options().find((option) => option.value === select.value);

    if (selected) {
      this.selectedOption.emit(selected);
    }
  }
}
