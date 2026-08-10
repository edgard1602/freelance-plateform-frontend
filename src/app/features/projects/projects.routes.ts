import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';
import { roleGuard } from '../../core/guards/role.guard';

export const PROJECTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/project-list/project-list.component').then(m => m.ProjectListComponent),
  },
  {
    path: 'create',
    loadComponent: () => import('./pages/project-create/project-create.component').then(m => m.ProjectCreateComponent),
    canActivate: [authGuard, roleGuard(['CLIENT'])],
  },
  {
    path: 'my-applications',
    loadComponent: () => import('./pages/my-applications/my-applications.component').then(m => m.MyApplicationsComponent),
    canActivate: [authGuard, roleGuard(['FREELANCER'])],
  },
  {
    path: 'my',
    loadComponent: () => import('./pages/my-projects/my-projects.component').then(m => m.MyProjectsComponent),
    canActivate: [authGuard, roleGuard(['CLIENT'])],
  },
  {
    path: ':id/applications',
    loadComponent: () => import('./pages/project-applications/project-applications.component').then(m => m.ProjectApplicationsComponent),
    canActivate: [authGuard, roleGuard(['CLIENT'])],
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/project-detail/project-detail.component').then(m => m.ProjectDetailComponent),
  },
];