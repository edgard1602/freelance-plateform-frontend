import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { LucideAngularModule, ChevronLeft, ChevronRight, SearchX } from 'lucide-angular';
import { ApplicationService } from '../../services/application.service';
import { ApplicationDto } from '../../models/application.model';
import { APPLICATION_STATUS_TOKENS } from '../../../../shared/ui/badge/status-tokens';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, LucideAngularModule],
  templateUrl: './my-applications.component.html',
})
export class MyApplicationsComponent implements OnInit {
  private applicationService = inject(ApplicationService);

  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  readonly SearchX = SearchX;

  statusTokens = APPLICATION_STATUS_TOKENS;

  applications = signal<ApplicationDto[]>([]);
  loading = signal(true);
  page = signal(0);
  totalPages = signal(0);
  readonly pageSize = 10;

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.applicationService.getMyApplications(this.page(), this.pageSize).subscribe({
      next: (res) => {
        this.applications.set(res.content);
        this.totalPages.set(res.totalPages);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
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