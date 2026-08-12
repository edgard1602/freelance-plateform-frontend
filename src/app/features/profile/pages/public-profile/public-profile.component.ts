import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { LucideAngularModule, ChevronLeft, MapPin, Briefcase, ExternalLink, TriangleAlert, MessageSquare } from 'lucide-angular';
import { UserProfileService } from '../../services/user-profile.service';
import { PublicProfileDto } from '../../../projects/models/public-profile.model';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import { MessagingService } from '../../../messaging/services/messaging.service';
import { RatingStarsComponent } from '../../../reviews/components/rating-stars/rating-stars.component';
import { ReviewListComponent } from '../../../reviews/components/review-list/review-list.component';

@Component({
  selector: 'app-public-profile',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, LucideAngularModule, RatingStarsComponent, ReviewListComponent],
  templateUrl: './public-profile.component.html',
})
export class PublicProfileComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userProfileService = inject(UserProfileService);
  private tokenStorage = inject(TokenStorageService);
  private messagingService = inject(MessagingService);

  readonly ChevronLeft = ChevronLeft;
  readonly MapPin = MapPin;
  readonly Briefcase = Briefcase;
  readonly ExternalLink = ExternalLink;
  readonly TriangleAlert = TriangleAlert;
  readonly MessageSquare = MessageSquare;

  profile = signal<PublicProfileDto | null>(null);
  loading = signal(true);
  notFound = signal(false);

  ngOnInit(): void {
    const userId = this.route.snapshot.paramMap.get('id');
    if (!userId) {
      this.notFound.set(true);
      this.loading.set(false);
      return;
    }

    if (userId === this.tokenStorage.currentUser()?.id) {
      this.router.navigate(['/profile/me']);
      return;
    }

    this.userProfileService.getPublicProfile(userId).subscribe({
      next: (profile) => {
        this.profile.set(profile);
        this.loading.set(false);
      },
      error: () => {
        this.notFound.set(true);
        this.loading.set(false);
      },
    });
  }

  goBack(): void {
    window.history.back();
  }

  sendMessage(profile: PublicProfileDto): void {
    this.messagingService.setActiveUserName(profile.fullName);
    this.router.navigate(['/messages', profile.id]);
  }
}