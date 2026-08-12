import { Component, input, computed } from '@angular/core';
import { LucideAngularModule, Star } from 'lucide-angular';

@Component({
  selector: 'app-rating-stars',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './rating-stars.component.html',
})
export class RatingStarsComponent {
  readonly Star = Star;
  readonly stars = [1, 2, 3, 4, 5];

  rating = input<number | null>(null);
  totalReviews = input<number>(0);
  size = input<number>(14);

  displayRating = computed(() => this.rating() ?? 0);
}