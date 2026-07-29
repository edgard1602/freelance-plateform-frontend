import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError, filter, take, BehaviorSubject } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { AuthService } from '../../features/auth/services/auth.service';
import { Router } from '@angular/router';

let isRefreshing = false;
const refreshedToken$ = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenStorage = inject(TokenStorageService);
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAuthEndpoint = req.url.includes('/auth/refresh') || req.url.includes('/auth/login');

  const token = tokenStorage.accessToken();
  const authReq = token && !isAuthEndpoint
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` }, withCredentials: true })
    : req.clone({ withCredentials: true });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      const code = error.error?.code;

      if (code === 'AUTH_002' && !isAuthEndpoint) {
        if (!isRefreshing) {
          isRefreshing = true;
          refreshedToken$.next(null);

          return authService.refreshToken().pipe(
            switchMap((newToken) => {
              isRefreshing = false;
              refreshedToken$.next(newToken);
              return next(authReq.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } }));
            }),
            catchError((refreshError) => {
              isRefreshing = false;
              tokenStorage.clearSession();
              router.navigate(['/login']);
              return throwError(() => refreshError);
            })
          );
        }

        return refreshedToken$.pipe(
          filter((t): t is string => t !== null),
          take(1),
          switchMap((newToken) =>
            next(authReq.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } }))
          )
        );
      }

      if (code === 'AUTH_003' || code === 'AUTH_005') {
        tokenStorage.clearSession();
        router.navigate(['/login']);
      }

      return throwError(() => error);
    })
  );
};