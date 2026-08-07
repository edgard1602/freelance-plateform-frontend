import { Component, inject, effect, ElementRef, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MessagingService } from '../../services/messaging.service';
import { MessageBubbleComponent } from '../../components/message-bubble/message-bubble.component';
import { MessageInputComponent } from '../../components/message-input/message-input.component';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [
    MessageBubbleComponent,
    MessageInputComponent
  ],
  templateUrl: './chat-window.component.html',
})
export class ChatWindowComponent {

  private route = inject(ActivatedRoute);
  private messagingService = inject(MessagingService);

  private scrollAnchor = viewChild<ElementRef>('scrollAnchor');


  private userId = toSignal(
    this.route.paramMap.pipe(
      map(p => p.get('userId')!)
    ),
    { initialValue: '' }
  );


  messages = this.messagingService.activeConversation;

  interlocutorName = this.messagingService.activeUserName;


  constructor() {


    effect(() => {

      const id = this.userId();


      console.log('🔥 ChatWindow userId :', id);


      if (id) {

        queueMicrotask(() => {

          this.messagingService.openConversation(id);

        });

      }

    });



    effect(() => {

      this.messages();

      this.scrollToBottom();

    });

  }



  private scrollToBottom(): void {

    requestAnimationFrame(() => {

      requestAnimationFrame(() => {

        this.scrollAnchor()
          ?.nativeElement
          .scrollIntoView({
            behavior: 'smooth',
            block: 'end'
          });

      });

    });

  }



  onSend(content: string): void {

    const id = this.userId();

    if (id) {

      this.messagingService.sendMessage(id, content);

    }

  }

}