import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '', loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES) },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/auth/pages/login/login.component').then(m => m.LoginComponent),
    // ⚠️ placeholder temporaire — sera remplacé par ShellComponent + DashboardHomeComponent dans feat/dashboard-theme
  },

  {
    path: 'projects',
    canActivate: [authGuard],
    loadChildren: () => import('./features/projects/projects.routes').then(m => m.PROJECTS_ROUTES),
  },

  {
    path: 'messages',
    canActivate: [authGuard],
    loadChildren: () => import('./features/messaging/messaging.routes').then(m => m.MESSAGING_ROUTES),
  },

  {
    path: 'notifications',
    canActivate: [authGuard],
    loadComponent: () => import('./features/notifications/pages/notification-list/notification-list.component').then(m => m.NotificationListComponent),
  },
  {
    path: 'contracts',
    canActivate: [authGuard],
    loadChildren: () => import('./features/contracts/contracts.routes').then(m => m.CONTRACTS_ROUTES),
  },
];