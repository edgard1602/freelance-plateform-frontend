import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConversationListComponent } from '../conversation-list/conversation-list.component';

@Component({
  selector: 'app-messaging-layout',
  standalone: true,
  imports: [RouterOutlet, ConversationListComponent],
  templateUrl: './messaging-layout.component.html',
})
export class MessagingLayoutComponent {}