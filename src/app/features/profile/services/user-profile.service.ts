import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse } from '../../../core/models/api-response.model';
import { UserDto, UpdateUserRequest } from '../../../core/models/user.model';
import { PublicProfileDto } from '../../projects/models/public-profile.model';


@Injectable({ providedIn: 'root' })
export class UserProfileService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/users';

  getMe(): Observable<UserDto> {
    return this.http.get<ApiResponse<UserDto>>(`${this.baseUrl}/me`).pipe(
      map((res) => res.data)
    );
  }

  updateMe(request: UpdateUserRequest): Observable<UserDto> {
    return this.http.put<ApiResponse<UserDto>>(`${this.baseUrl}/me`, request).pipe(
      map((res) => res.data)
    );
  }

  getPublicProfile(userId: string): Observable<PublicProfileDto> {
    return this.http.get<ApiResponse<PublicProfileDto>>(`${this.baseUrl}/${userId}/profile`).pipe(
      map((res) => res.data)
    );
  }
}