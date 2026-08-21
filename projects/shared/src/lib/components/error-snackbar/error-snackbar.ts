import { Component, effect, input, signal } from '@angular/core';

@Component({
  selector: 'app-error-snackbar',
  templateUrl: './error-snackbar.html',
  styleUrl: './error-snackbar.css',
})
export class ErrorSnackbar {
  error = input<string | null>(null);
  isDismissed = signal(false);

  constructor() {
    effect(() => {
      if (this.error()) {
        this.isDismissed.set(false);
      }
    });
  }

  dismiss() {
    this.isDismissed.set(true);
  }
}
