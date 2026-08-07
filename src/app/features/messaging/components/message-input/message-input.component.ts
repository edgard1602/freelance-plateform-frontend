import { Component, output, viewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Send } from 'lucide-angular';

@Component({
  selector: 'app-message-input',
  standalone: true,
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './message-input.component.html',
})
export class MessageInputComponent {
  readonly Send = Send;

  send = output<string>();
  private textarea = viewChild<ElementRef<HTMLTextAreaElement>>('input');

  value = '';

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }

  submit(): void {
    const trimmed = this.value.trim();
    if (!trimmed) return;
    this.send.emit(trimmed);
    this.value = '';
    this.autoResize();
  }

  autoResize(): void {
    const el = this.textarea()?.nativeElement;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
    }
  }
}