import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, PageResponse } from '../../../core/models/api-response.model';
import { AdminStatsDto, AdminUserDto } from '../models/admin.model';
import { ProjectDto } from '../../projects/models/project.model';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/admin';

  getStats(): Observable<AdminStatsDto> {
    return this.http.get<ApiResponse<AdminStatsDto>>(`${this.baseUrl}/stats`).pipe(
      map((res) => res.data)
    );
  }

  getUsers(page: number, size: number): Observable<PageResponse<AdminUserDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<AdminUserDto>>>(`${this.baseUrl}/users`, { params }).pipe(
      map((res) => res.data)
    );
  }

  suspendUser(userId: string): Observable<AdminUserDto> {
    return this.http.put<ApiResponse<AdminUserDto>>(`${this.baseUrl}/users/${userId}/suspend`, {}).pipe(
      map((res) => res.data)
    );
  }

  reactivateUser(userId: string): Observable<AdminUserDto> {
    return this.http.put<ApiResponse<AdminUserDto>>(`${this.baseUrl}/users/${userId}/reactivate`, {}).pipe(
      map((res) => res.data)
    );
  }

  getProjects(page: number, size: number): Observable<PageResponse<ProjectDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<ProjectDto>>>(`${this.baseUrl}/projects`, { params }).pipe(
      map((res) => res.data)
    );
  }

  deleteProject(projectId: string): Observable<void> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/projects/${projectId}`).pipe(
      map(() => undefined)
    );
  }
}