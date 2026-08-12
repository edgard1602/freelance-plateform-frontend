import { Component, inject, signal } from '@angular/core';
import { Router, RouterLinkActive } from '@angular/router';
import { MessagingService } from '../../services/messaging.service';
import { ConversationSummary } from '../../models/message.model';
import { RelativeTimestampPipe } from '../../../../shared/ui/pipes/relative-timestamp.pipe';


@Component({
  selector: 'app-conversation-list',
  standalone: true,
  imports: [RouterLinkActive, RelativeTimestampPipe],
  templateUrl: './conversation-list.component.html',
})
export class ConversationListComponent {

  private messagingService = inject(MessagingService);
  private router = inject(Router);


  // ✅ vient maintenant du service
  conversations = this.messagingService.conversations;


  isLoading = signal(true);
  hasError = signal(false);



  constructor() {

    this.messagingService.loadConversations();


    // petit délai pour gérer le loading
    this.isLoading.set(false);

  }



  openConversation(conv: ConversationSummary): void {

    this.messagingService.setActiveUserName(
      conv.userName
    );


    this.router.navigate([
      '/messages',
      conv.userId
    ]);

  }

}