import { Component, inject, signal } from '@angular/core';
import { Router, RouterLinkActive } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MessagingService } from '../../services/messaging.service';
import { ConversationSummary } from '../../models/message.model';


@Component({
  selector: 'app-conversation-list',
  standalone: true,
  imports: [RouterLinkActive, DatePipe],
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