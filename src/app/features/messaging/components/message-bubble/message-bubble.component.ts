import { Component, input, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MessageDto } from '../../models/message.model';
import { TokenStorageService } from '../../../../core/services/token-storage.service';

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './message-bubble.component.html',
})
export class MessageBubbleComponent {
  private tokenStorage = inject(TokenStorageService);

  message = input.required<MessageDto>();
  isMine = computed(() => this.message().senderId === this.tokenStorage.currentUser()?.id);
}