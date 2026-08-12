import { Routes } from '@angular/router';

export const PROFILE_ROUTES: Routes = [
  {
    path: 'me',
    loadComponent: () => import('./pages/my-profile/my-profile.component').then(m => m.MyProfileComponent),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/public-profile/public-profile.component').then(m => m.PublicProfileComponent),
  },
];