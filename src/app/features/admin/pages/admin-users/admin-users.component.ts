import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LucideAngularModule, ShieldOff, ShieldCheck, LoaderCircle, MessageSquare } from 'lucide-angular';
import { AdminService } from '../../services/admin.service';
import { AdminUserDto } from '../../models/admin.model';
import { Router, RouterLink } from '@angular/router';
import { MessagingService } from '../../../messaging/services/messaging.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [DatePipe, LucideAngularModule, RouterLink],
  templateUrl: './admin-users.component.html',
})
export class AdminUsersComponent implements OnInit {
  private adminService = inject(AdminService);
  private messagingService = inject(MessagingService);
  private router = inject(Router);

  readonly ShieldOff = ShieldOff;
  readonly ShieldCheck = ShieldCheck;
  readonly LoaderCircle = LoaderCircle;
  readonly MessageSquare = MessageSquare;


  users = signal<AdminUserDto[]>([]);
  loading = signal(true);
  actingId = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.adminService.getUsers(0, 50).subscribe({
      next: (res) => {
        this.users.set(res.content);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  toggleSuspend(user: AdminUserDto): void {
    if (this.actingId()) return;
    this.actingId.set(user.id);

    const action = user.status === 'SUSPENDED'
      ? this.adminService.reactivateUser(user.id)
      : this.adminService.suspendUser(user.id);

    action.subscribe({
      next: (updated) => {
        this.users.update((list) => list.map((u) => (u.id === updated.id ? updated : u)));
        this.actingId.set(null);
      },
      error: () => this.actingId.set(null),
    });
  }

  sendMessage(user: AdminUserDto): void {
    this.messagingService.setActiveUserName(user.fullName);
    this.router.navigate(['/messages', user.id]);
  }
}