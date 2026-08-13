import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { LucideAngularModule, Trash2, LoaderCircle } from 'lucide-angular';
import { AdminService } from '../../services/admin.service';
import { ProjectDto } from '../../../projects/models/project.model';
import { PROJECT_STATUS_TOKENS } from '../../../../shared/ui/badge/status-tokens';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [RouterLink, DatePipe, LucideAngularModule],
  templateUrl: './admin-projects.component.html',
})
export class AdminProjectsComponent implements OnInit {
  private adminService = inject(AdminService);

  readonly Trash2 = Trash2;
  readonly LoaderCircle = LoaderCircle;

  statusTokens = PROJECT_STATUS_TOKENS;

  projects = signal<ProjectDto[]>([]);
  loading = signal(true);
  deletingId = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.adminService.getProjects(0, 50).subscribe({
      next: (res) => {
        this.projects.set(res.content);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  deleteProject(project: ProjectDto): void {
    if (this.deletingId()) return;
    if (!confirm(`Supprimer le projet "${project.title}" ? Cette action est irréversible.`)) return;

    this.deletingId.set(project.id);
    this.adminService.deleteProject(project.id).subscribe({
      next: () => {
        this.projects.update((list) => list.filter((p) => p.id !== project.id));
        this.deletingId.set(null);
      },
      error: () => this.deletingId.set(null),
    });
  }
}