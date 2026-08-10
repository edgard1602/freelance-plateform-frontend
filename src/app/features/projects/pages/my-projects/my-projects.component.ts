import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { LucideAngularModule, Plus, ChevronLeft, ChevronRight, FolderOpen } from 'lucide-angular';
import { ProjectService } from '../../services/project.service';
import { ProjectDto } from '../../models/project.model';
import { PROJECT_STATUS_TOKENS } from '../../../../shared/ui/badge/status-tokens';

@Component({
  selector: 'app-my-projects',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DatePipe, LucideAngularModule],
  templateUrl: './my-projects.component.html',
})
export class MyProjectsComponent implements OnInit {
  private projectService = inject(ProjectService);

  readonly Plus = Plus;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;
  readonly FolderOpen = FolderOpen;

  statusTokens = PROJECT_STATUS_TOKENS;

  projects = signal<ProjectDto[]>([]);
  loading = signal(true);
  page = signal(0);
  totalPages = signal(0);
  readonly pageSize = 10;

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.projectService.getMyProjects(this.page(), this.pageSize).subscribe({
      next: (res) => {
        this.projects.set(res.content);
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