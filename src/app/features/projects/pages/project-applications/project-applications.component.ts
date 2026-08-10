import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { LucideAngularModule, ChevronLeft, Check, LoaderCircle, Inbox } from 'lucide-angular';
import { ApplicationService } from '../../services/application.service';
import { ApplicationDto } from '../../models/application.model';
import { APPLICATION_STATUS_TOKENS } from '../../../../shared/ui/badge/status-tokens';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-project-applications',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, LucideAngularModule],
  templateUrl: './project-applications.component.html',
})
export class ProjectApplicationsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private applicationService = inject(ApplicationService);
  private toast = inject(ToastService);

  readonly ChevronLeft = ChevronLeft;
  readonly Check = Check;
  readonly LoaderCircle = LoaderCircle;
  readonly Inbox = Inbox;

  statusTokens = APPLICATION_STATUS_TOKENS;

  projectId = '';
  applications = signal<ApplicationDto[]>([]);
  loading = signal(true);
  acceptingId = signal<string | null>(null);

  ngOnInit(): void {
    this.projectId = this.route.snapshot.paramMap.get('id') ?? '';
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.applicationService.getProjectApplications(this.projectId, 0, 50).subscribe({
      next: (res) => {
        this.applications.set(res.content);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  accept(applicationId: string): void {
    if (this.acceptingId()) return;
    this.acceptingId.set(applicationId);

    this.applicationService.acceptApplication(applicationId).subscribe({
      next: () => {
        this.toast.success('Candidature acceptée — contrat créé');
        this.acceptingId.set(null);
        this.load();
      },
      error: () => {
        this.acceptingId.set(null);
      },
    });
  }
}