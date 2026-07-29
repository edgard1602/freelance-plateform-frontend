import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';
import { UserRole } from '../models/user.model';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return () => {
    const tokenStorage = inject(TokenStorageService);
    const router = inject(Router);
    const user = tokenStorage.currentUser();

    if (user && allowedRoles.includes(user.role)) return true;

    router.navigate(['/dashboard']);
    return false;
  };
};