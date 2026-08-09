import { Component, inject, signal, effect, computed } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { LucideAngularModule, Search, SearchX, ChevronLeft, ChevronRight } from 'lucide-angular';
import { ProjectService } from '../../services/project.service';
import { ProjectDto, ProjectStatus } from '../../models/project.model';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { ProjectCardSkeletonComponent } from '../../components/project-card-skeleton/project-card-skeleton.component';
import { ProjectFiltersComponent } from '../../components/project-filters/project-filters.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule, ProjectCardComponent, ProjectCardSkeletonComponent, ProjectFiltersComponent],
  templateUrl: './project-list.component.html',
})
export class ProjectListComponent {
  private projectService = inject(ProjectService);

  readonly Search = Search;
  readonly SearchX = SearchX;
  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;

  searchControl = new FormControl('', { nonNullable: true });
  private searchQuery = toSignal(
    this.searchControl.valueChanges.pipe(debounceTime(350), distinctUntilChanged()),
    { initialValue: '' }
  );

  statusFilter = signal<ProjectStatus | undefined>(undefined);
  currentPage = signal(0);
  readonly pageSize = 9;

  projects = signal<ProjectDto[]>([]);
  totalPages = signal(0);
  totalElements = signal(0);
  isLoading = signal(true);
  hasError = signal(false);

  pagesArray = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i));
  skeletonArray = Array.from({ length: 6 });

  constructor() {
    effect(() => {
      const query = this.searchQuery();
      const status = this.statusFilter();
      const page = this.currentPage();
      this.fetchProjects(query, status, page);
    }, { allowSignalWrites: true });
  }

  private fetchProjects(query: string, status: ProjectStatus | undefined, page: number): void {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.projectService.search({ query, status, page, size: this.pageSize }).subscribe({
      next: (res) => {
        this.projects.set(res.content);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.hasError.set(true);
      },
    });
  }

  onStatusChange(status: ProjectStatus | undefined): void {
    this.currentPage.set(0);
    this.statusFilter.set(status);
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages()) return;
    this.currentPage.set(page);
  }
}