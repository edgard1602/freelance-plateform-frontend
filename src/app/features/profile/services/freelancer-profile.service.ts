import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { FreelancerProfileDto, UpdateFreelancerProfileRequest } from '../models/freelancer-profile.model';
import { ApiResponse } from '../../../core/models/api-response.model';


@Injectable({ providedIn: 'root' })
export class FreelancerProfileService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/users/me/freelancer-profile';

  getMyProfile(): Observable<FreelancerProfileDto> {
    return this.http.get<ApiResponse<FreelancerProfileDto>>(this.baseUrl).pipe(
      map((res) => res.data)
    );
  }

  updateMyProfile(request: UpdateFreelancerProfileRequest): Observable<FreelancerProfileDto> {
    return this.http.put<ApiResponse<FreelancerProfileDto>>(this.baseUrl, request).pipe(
      map((res) => res.data)
    );
  }
}