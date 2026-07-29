import { Injectable, signal, computed } from '@angular/core';
import { UserDto } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private readonly _accessToken = signal<string | null>(null);
  private readonly _currentUser = signal<UserDto | null>(null);

  readonly accessToken = this._accessToken.asReadonly();
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._accessToken() !== null);

  setSession(accessToken: string, user: UserDto): void {
    this._accessToken.set(accessToken);
    this._currentUser.set(user);
  }

  updateAccessToken(accessToken: string): void {
    this._accessToken.set(accessToken);
  }

  clearSession(): void {
    this._accessToken.set(null);
    this._currentUser.set(null);
  }
}