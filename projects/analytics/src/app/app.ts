import { Component, inject } from '@angular/core';
import { Card, Chart, DashboardStore, Severity } from '@shared';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Card, Chart]
})
export class App {


  store = inject(DashboardStore);
  constructor() {
    console.log('Analytics stared')
  }

  severitySelected(severity: Severity | null) {
    if (severity) {
      this.store.updateSeverityFilter(severity);
    } else {
      this.store.updateSeverityFilter(null);
    }
  }
}
