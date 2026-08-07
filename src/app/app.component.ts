import { Component, inject, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastContainerComponent } from './shared/ui/toast-container/toast-container.component';
import { WebsocketService } from './core/services/websocket.service';
import { MessagingService } from './features/messaging/services/messaging.service';
import { TokenStorageService } from './core/services/token-storage.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastContainerComponent],
  template: `<router-outlet /><app-toast-container />`,
})
export class AppComponent {
  private ws = inject(WebsocketService);
  private messagingService = inject(MessagingService);
  private tokenStorage = inject(TokenStorageService);

  constructor() {
    // Connecte le WebSocket dès qu'une session devient active (login ou bootstrap réussi)
    effect(() => {
      if (this.tokenStorage.isAuthenticated()) {
        this.ws.connect();
        this.messagingService.subscribeToIncomingMessages();
      } else {
        this.ws.disconnect();
        this.messagingService.reset();
      }
    }, { allowSignalWrites: true });
  }
}