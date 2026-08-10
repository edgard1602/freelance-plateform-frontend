import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { ApiResponse, PageResponse } from '../../../core/models/api-response.model';
import { NotificationDto } from '../models/notification.model';
import { WebsocketService } from '../../../core/services/websocket.service';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private http = inject(HttpClient);
  private websocket = inject(WebsocketService);
  private readonly baseUrl = '/api/notifications';

  private readonly _notifications = signal<NotificationDto[]>([]);
  private readonly _unreadCount = signal(0);

  readonly notifications = this._notifications.asReadonly();
  readonly unreadCount = this._unreadCount.asReadonly();

  private wsInitialized = false;

  /** À appeler une fois (ex: depuis la page notifications) pour brancher le flux temps réel. */
  initRealtime(): void {
    if (this.wsInitialized) return;
    this.wsInitialized = true;

    this.websocket.subscribe<NotificationDto>('/user/queue/notifications', (notification) => {
      this._notifications.update((list) => [notification, ...list]);
      if (!notification.read) {
        this._unreadCount.update((count) => count + 1);
      }
    });
  }

  loadNotifications(page: number, size: number): Observable<PageResponse<NotificationDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<NotificationDto>>>(this.baseUrl, { params }).pipe(
      map((res) => res.data),
      tap((res) => this._notifications.set(res.content))
    );
  }

  refreshUnreadCount(): void {
    this.http.get<ApiResponse<number>>(`${this.baseUrl}/unread/count`).pipe(
      map((res) => res.data)
    ).subscribe((count) => this._unreadCount.set(count));
  }

  markAllAsRead(): Observable<void> {
    return this.http.put<ApiResponse<void>>(`${this.baseUrl}/read-all`, {}).pipe(
      map(() => undefined),
      tap(() => {
        this._notifications.update((list) => list.map((n) => ({ ...n, read: true })));
        this._unreadCount.set(0);
      })
    );
  }
}