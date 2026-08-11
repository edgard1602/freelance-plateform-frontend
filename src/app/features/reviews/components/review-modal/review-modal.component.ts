import { Component, inject, input, output, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { LucideAngularModule, X, Star, Send, LoaderCircle } from 'lucide-angular';
import { ReviewService } from '../../services/review.service';

@Component({
  selector: 'app-review-modal',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './review-modal.component.html',
})
export class ReviewModalComponent {
  private reviewService = inject(ReviewService);

  readonly X = X;
  readonly Star = Star;
  readonly Send = Send;
  readonly LoaderCircle = LoaderCircle;
  readonly stars = [1, 2, 3, 4, 5];

  contractId = input.required<string>();
  revieweeName = input.required<string>();

  closed = output<void>();
  submitted = output<void>();

  rating = signal(0);
  hoverRating = signal(0);
  comment = signal('');
  submitting = signal(false);
  alreadyReviewed = signal(false);

  onCommentInput(event: Event): void {
    this.comment.set((event.target as HTMLTextAreaElement).value);
  }

  setRating(value: number): void {
    this.rating.set(value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.submitting() || this.rating() === 0) return;
    this.submitting.set(true);

    this.reviewService.createReview({
      contractId: this.contractId(),
      rating: this.rating(),
      comment: this.comment().trim() || undefined,
    }).subscribe({
      next: () => {
        this.submitted.emit();
      },
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        if (err.error?.code === 'REV_002') {
          this.alreadyReviewed.set(true);
        }
      },
    });
  }

  close(): void {
    this.closed.emit();
  }
}