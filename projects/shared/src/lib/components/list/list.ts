import { Component, input, computed, signal, output } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { Finding, Severity } from '../../core/finding.models';
@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
  imports: [DatePipe, NgClass],
})
export class List {

  // 1. Convert Record to Array for rendering
  findingsArray = input.required<Finding[]>();

  // 2. State for infinite scrolling (starts at 100)
  visibleCount = signal<number>(100);

  // 3. Derived UI states
  isEmpty = computed(() => this.findingsArray().length === 0);

  hasMore = computed(() => this.visibleCount() < this.findingsArray().length);

  // 4. The actual array sliced for the UI
  visibleFindings = computed(() => {
    return this.findingsArray().slice(0, this.visibleCount());
  });

  selectedFindingsEmitter = output<Finding>();


  onSelection(selectedFinding:Finding){
    this.selectedFindingsEmitter.emit(selectedFinding)
  }
  /**
   * Infinite Scroll Logic
   * Increases the visible count by 100 when the user scrolls near the bottom.
   */
  onScroll(event: Event): void {
    const target = event.target as HTMLElement;
    const distanceToBottom = target.scrollHeight - target.scrollTop - target.clientHeight;

    // If user is within 50px of the bottom, load the next batch
    if (distanceToBottom <= 50 && this.hasMore()) {
      this.visibleCount.update((count) => count + 100);
    }
  }

  /**
   * Translates severity strings to Tailwind color utility classes.
   */
  getSeverityClasses(severity: Severity): string {
    switch (severity) {
      case 'critical':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'high':
        return 'bg-orange-400/10 text-orange-400 border-orange-400/20';
      case 'medium':
        return 'bg-amber-300/10 text-amber-300 border-amber-300/20';
      case 'low':
        return 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20';
      default:
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  }
}
