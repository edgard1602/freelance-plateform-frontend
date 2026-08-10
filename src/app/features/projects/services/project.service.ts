import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, PageResponse } from '../../../core/models/api-response.model';
import { ProjectDto, ProjectFilters, CreateProjectRequest } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/projects';

  search(filters: ProjectFilters): Observable<PageResponse<ProjectDto>> {
    let params = new HttpParams()
      .set('page', filters.page)
      .set('size', filters.size);

    if (filters.query) params = params.set('query', filters.query);
    if (filters.status) params = params.set('status', filters.status);
    if (filters.minBudget != null) params = params.set('minBudget', filters.minBudget);
    if (filters.maxBudget != null) params = params.set('maxBudget', filters.maxBudget);
    filters.skillIds?.forEach(id => params = params.append('skillIds', id));

    return this.http.get<ApiResponse<PageResponse<ProjectDto>>>(this.baseUrl, { params }).pipe(
      map(res => res.data)
    );
  }

  getById(id: string): Observable<ProjectDto> {
    return this.http.get<ApiResponse<ProjectDto>>(`${this.baseUrl}/${id}`).pipe(
      map(res => res.data)
    );
  }

  getMyProjects(page: number, size: number): Observable<PageResponse<ProjectDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<ProjectDto>>>(`${this.baseUrl}/my`, { params }).pipe(
      map(res => res.data)
    );
  }

  create(request: CreateProjectRequest): Observable<ProjectDto> {
    return this.http.post<ApiResponse<ProjectDto>>(this.baseUrl, request).pipe(
      map(res => res.data)
    );
  }
}