import { Component, effect, ElementRef, inject, input } from '@angular/core';
import { Finding } from '../../core/finding.models'; // Adjust path if necessary

@Component({
  selector: 'app-details',
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  finding = input<Finding | null>(null);
  private el = inject(ElementRef);

  constructor() {
    effect(() => {
      if (this.finding()) {
        this.el.nativeElement.scrollIntoView?.({ behavior: 'smooth' });
      }
    });
  }
}