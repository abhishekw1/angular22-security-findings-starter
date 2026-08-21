import { Component, effect, ElementRef, input, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-search-input',
  imports: [],
  templateUrl: './search-input.html',
  styleUrl: './search-input.css',
})
export class SearchInput {
  clearSelection = input<boolean>(false);
  searchChange = output<string>();
  sInputRef = viewChild<ElementRef<HTMLInputElement>>('sInput');


  constructor() {
    effect(() => {
      if (this.clearSelection()) {
        const select = this.sInputRef();
        if (select) {
          select.nativeElement.value = '';
        }
      }
    });
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }
}
