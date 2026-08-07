import { Component } from '@angular/core';
import { LucideAngularModule, MessageSquare } from 'lucide-angular';

@Component({
  selector: 'app-no-conversation-selected',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './no-conversation-selected.component.html',
})
export class NoConversationSelectedComponent {
  readonly MessageSquare = MessageSquare;
}