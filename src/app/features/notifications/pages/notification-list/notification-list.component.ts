import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { LucideAngularModule, Bell, Check, ChevronLeft, ChevronRight, Inbox } from 'lucide-angular';
import { NotificationService } from '../../services/notification.service';
import { NotificationDto, NotificationType } from '../../models/notification.model';

const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  APPLICATION_RECEIVED: 'Nouvelle candidature',
  APPLICATION_ACCEPTED: 'Candidature acceptée',
  APPLICATION_REJECTED: 'Candidature refusée',
  PROJECT_AWARDED: 'Projet attribué',
  NEW_MESSAGE: 'Nouveau message',
  REVIEW_RECEIVED: 'Nouvelle évaluation',
  ACCOUNT_VERIFIED: 'Compte vérifié',
};

@Component({
  selector: 'app-notification-list',
  standalone: true,
  imports: [RouterLink, DatePipe, LucideAngularModule],
  templateUrl: './notification-list.component.html',
})
export class NotificationListComponent implements OnInit {
  private notificationService = inject(NotificationService);

  readonly Bell = Bell;
  readonly Check = Check;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  readonly Inbox = Inbox;

  typeLabels = NOTIFICATION_TYPE_LABELS;

  notifications = this.notificationService.notifications;
  unreadCount = this.notificationService.unreadCount;

  loading = signal(true);
  markingAllRead = signal(false);
  page = signal(0);
  totalPages = signal(0);
  readonly pageSize = 15;

  ngOnInit(): void {
    this.notificationService.initRealtime();
    this.notificationService.refreshUnreadCount();
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.notificationService.loadNotifications(this.page(), this.pageSize).subscribe({
      next: (res) => {
        this.totalPages.set(res.totalPages);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  onMarkAllAsRead(): void {
    if (this.markingAllRead() || this.unreadCount() === 0) return;
    this.markingAllRead.set(true);
    this.notificationService.markAllAsRead().subscribe({
      next: () => this.markingAllRead.set(false),
      error: () => this.markingAllRead.set(false),
    });
  }

  previousPage(): void {
    if (this.page() === 0) return;
    this.page.update((p) => p - 1);
    this.load();
  }

  nextPage(): void {
    if (this.page() + 1 >= this.totalPages()) return;
    this.page.update((p) => p + 1);
    this.load();
  }
}