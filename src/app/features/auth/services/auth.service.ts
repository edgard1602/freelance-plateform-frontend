// src/app/features/auth/services/auth.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, map, catchError, of } from 'rxjs';
import { TokenStorageService } from '../../../core/services/token-storage.service';
import { ApiResponse } from '../../../core/models/api-response.model';
import { UserDto } from '../../../core/models/user.model';
import { SKIP_ERROR_TOAST } from '../../../core/interceptors/http-context.tokens';

interface AuthResponse {
  accessToken: string;
  user: UserDto;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'CLIENT' | 'FREELANCER';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private tokenStorage = inject(TokenStorageService);

  private readonly baseUrl = '/api/auth';

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/login`, credentials, { withCredentials: true }).pipe(
      map(res => res.data),
      tap(({ accessToken, user }) => this.tokenStorage.setSession(accessToken, user))
    );
  }

  register(payload: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/register`, payload, { withCredentials: true }).pipe(
      map(res => res.data),
      tap(({ accessToken, user }) => this.tokenStorage.setSession(accessToken, user))
    );
  }

  /**
   * Appelé par authInterceptor (retry sur AUTH_002 en cours de session) ET par bootstrapSession() au démarrage.
   * Le contexte optionnel permet de faire taire error.interceptor pour l'appel de démarrage spécifiquement.
   */
  refreshToken(context?: HttpContext): Observable<string> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/refresh`, {}, {
      withCredentials: true,
      context: context ?? new HttpContext(),
    }).pipe(
      map(res => res.data),
      tap(({ accessToken, user }) => this.tokenStorage.setSession(accessToken, user)),
      map(({ accessToken }) => accessToken)
    );
  }

  /** Tentative silencieuse au démarrage — aucun toast même en cas d'échec (AUTH_003 normal si pas encore connecté) */
  bootstrapSession(): Observable<boolean> {
    const silentContext = new HttpContext().set(SKIP_ERROR_TOAST, true);
    return this.refreshToken(silentContext).pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  logout(): void {
    this.http.post(`${this.baseUrl}/logout`, {}, { withCredentials: true }).subscribe({
      complete: () => this.cleanup(),
      error: () => this.cleanup(),
    });
  }

  private cleanup(): void {
    this.tokenStorage.clearSession();
    this.router.navigate(['/login']);
  }
}