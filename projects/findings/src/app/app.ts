import { Component, inject } from '@angular/core';
import { Card, List, Details, DashboardStore, Finding } from '@shared';
@Component({
  selector: 'app-root',
  imports: [Card, List, Details],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  store = inject(DashboardStore);
  filteredFindings = this.store.filteredFindings;
  selectedFindings!: Finding;

  onSelection(sFinding: Finding) {
    this.selectedFindings = sFinding;
  }
}
