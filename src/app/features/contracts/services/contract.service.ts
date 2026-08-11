import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, PageResponse } from '../../../core/models/api-response.model';
import { ContractDto, ContractStatus } from '../models/contract.model';

@Injectable({ providedIn: 'root' })
export class ContractService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/contracts';

  getMyContracts(status: ContractStatus | undefined, page: number, size: number): Observable<PageResponse<ContractDto>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (status) params = params.set('status', status);

    return this.http.get<ApiResponse<PageResponse<ContractDto>>>(`${this.baseUrl}/my`, { params }).pipe(
      map((res) => res.data)
    );
  }

  confirmCompletion(contractId: string): Observable<ContractDto> {
    return this.http.post<ApiResponse<ContractDto>>(`${this.baseUrl}/${contractId}/confirm-completion`, {}).pipe(
      map((res) => res.data)
    );
  }
}