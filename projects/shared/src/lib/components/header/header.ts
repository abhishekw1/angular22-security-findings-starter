import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  streamStatus = input.required<'disconnected' | 'connected' | 'reconnecting' | 'error'>();
  streamErrorMessage = input<string | null>(null);

  statusLabel = computed(() => {
    switch (this.streamStatus()) {
      case 'connected': return 'Live';
      case 'reconnecting': return 'Reconnecting…';
      case 'error': return 'Connection Error';
      case 'disconnected': return 'Disconnected';
    }
  });
}
