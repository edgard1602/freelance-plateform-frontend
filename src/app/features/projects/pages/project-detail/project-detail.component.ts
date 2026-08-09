import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { LucideAngularModule, ChevronLeft, TriangleAlert, CircleCheck } from 'lucide-angular';
import { ProjectService } from '../../services/project.service';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import { ProjectDto } from '../../models/project.model';
import { ApplicationDto } from '../../models/application.model';
import { PROJECT_STATUS_TOKENS } from '../../../../shared/ui/badge/status-tokens';
import { ApplicationModalComponent } from '../../components/application-modal/application-modal.component';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, LucideAngularModule, ApplicationModalComponent],
  templateUrl: './project-detail.component.html',
})
export class ProjectDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private projectService = inject(ProjectService);
  private tokenStorage = inject(TokenStorageService);

  readonly ChevronLeft = ChevronLeft;
  readonly TriangleAlert = TriangleAlert;
  readonly CircleCheck = CircleCheck;

  statusTokens = PROJECT_STATUS_TOKENS;
  currentUser = this.tokenStorage.currentUser;

  project = signal<ProjectDto | null>(null);
  loading = signal(true);
  notFound = signal(false);
  showApplicationModal = signal(false);
  alreadyApplied = signal(false);

  isOwner = computed(() => {
    const user = this.currentUser();
    const proj = this.project();
    return !!user && !!proj && user.id === proj.clientId;
  });

  isFreelancer = computed(() => this.currentUser()?.role === 'FREELANCER');

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.notFound.set(true);
      this.loading.set(false);
      return;
    }
    this.projectService.getById(id).subscribe({
      next: (project) => {
        this.project.set(project);
        this.loading.set(false);
      },
      error: () => {
        this.notFound.set(true);
        this.loading.set(false);
      },
    });
  }

  openApplicationModal(): void {
    this.showApplicationModal.set(true);
  }

  onApplicationClosed(): void {
    this.showApplicationModal.set(false);
  }

  onApplicationSent(_application: ApplicationDto): void {
    this.showApplicationModal.set(false);
    this.alreadyApplied.set(true);
  }

  onAlreadyApplied(): void {
    this.alreadyApplied.set(true);
  }
}