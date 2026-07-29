import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, map, catchError, of } from 'rxjs';
import { TokenStorageService } from '../../../core/services/token-storage.service';
import { ApiResponse } from '../../../core/models/api-response.model';
import { UserDto } from '../../../core/models/user.model';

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

  /** Appelé par authInterceptor sur AUTH_002, et au bootstrap de l'app */
  refreshToken(): Observable<string> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/refresh`, {}, { withCredentials: true }).pipe(
      map(res => res.data),
      tap(({ accessToken, user }) => this.tokenStorage.setSession(accessToken, user)),
      map(({ accessToken }) => accessToken)
    );
  }

  /** Tentative silencieuse au démarrage — restaure la session si le cookie refresh est encore valide */
  bootstrapSession(): Observable<boolean> {
    return this.refreshToken().pipe(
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