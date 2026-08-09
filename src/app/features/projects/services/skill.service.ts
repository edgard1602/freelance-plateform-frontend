import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse } from '../../../core/models/api-response.model';
import { SkillDto } from '../models/skill.model';

@Injectable({ providedIn: 'root' })
export class SkillService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/skills';

  getAll(): Observable<SkillDto[]> {
    return this.http.get<ApiResponse<SkillDto[]>>(this.baseUrl).pipe(
      map(res => res.data)
    );
  }
}