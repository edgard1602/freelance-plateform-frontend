import { Component, inject, signal, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { LucideAngularModule, Users, FolderOpen, FileText, DollarSign } from 'lucide-angular';
import { AdminService } from '../../services/admin.service';
import { AdminStatsDto } from '../../models/admin.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CurrencyPipe, LucideAngularModule],
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);

  readonly Users = Users;
  readonly FolderOpen = FolderOpen;
  readonly FileText = FileText;
  readonly DollarSign = DollarSign;

  stats = signal<AdminStatsDto | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    this.adminService.getStats().subscribe({
      next: (stats) => {
        this.stats.set(stats);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}