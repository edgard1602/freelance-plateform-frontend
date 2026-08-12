import { Component, inject, input, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LucideAngularModule, MessageSquare } from 'lucide-angular';
import { ReviewService } from '../../services/review.service';
import { ReviewDto } from '../../models/review.model';
import { RatingStarsComponent } from '../rating-stars/rating-stars.component';

@Component({
  selector: 'app-review-list',
  standalone: true,
  imports: [DatePipe, LucideAngularModule, RatingStarsComponent],
  templateUrl: './review-list.component.html',
})
export class ReviewListComponent implements OnInit {
  private reviewService = inject(ReviewService);

  readonly MessageSquare = MessageSquare;

  userId = input.required<string>();

  reviews = signal<ReviewDto[]>([]);
  loading = signal(true);

  ngOnInit(): void {
    this.reviewService.getReviewsForUser(this.userId(), 0, 20).subscribe({
      next: (res) => {
        this.reviews.set(res.content);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }
}