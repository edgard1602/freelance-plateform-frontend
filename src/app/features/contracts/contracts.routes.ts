import { Routes } from '@angular/router';

export const CONTRACTS_ROUTES: Routes = [
  {
    path: 'my',
    loadComponent: () => import('./pages/my-contracts/my-contracts.component').then(m => m.MyContractsComponent),
  },
];