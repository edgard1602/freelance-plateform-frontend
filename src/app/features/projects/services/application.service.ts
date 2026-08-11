import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, PageResponse } from '../../../core/models/api-response.model';
import { ApplicationDto, CreateApplicationRequest } from '../models/application.model';
import { ContractDto } from '../../contracts/models/contract.model';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/projects';

  apply(request: CreateApplicationRequest): Observable<ApplicationDto> {
    return this.http.post<ApiResponse<ApplicationDto>>(`${this.baseUrl}/applications`, request).pipe(
      map(res => res.data)
    );
  }

  getMyApplications(page: number, size: number): Observable<PageResponse<ApplicationDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<ApplicationDto>>>(`${this.baseUrl}/applications/my`, { params }).pipe(
      map(res => res.data)
    );
  }

  getProjectApplications(projectId: string, page: number, size: number): Observable<PageResponse<ApplicationDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<ApplicationDto>>>(`${this.baseUrl}/${projectId}/applications`, { params }).pipe(
      map(res => res.data)
    );
  }

  acceptApplication(applicationId: string): Observable<ContractDto> {
    return this.http.post<ApiResponse<ContractDto>>(`${this.baseUrl}/applications/${applicationId}/accept`, {}).pipe(
      map(res => res.data)
    );
  }
}