import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, PageResponse } from '../../../core/models/api-response.model';
import { ReviewDto, CreateReviewRequest } from '../models/review.model';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private http = inject(HttpClient);
  private readonly baseUrl = '/api/reviews';

  createReview(request: CreateReviewRequest): Observable<ReviewDto> {
    return this.http.post<ApiResponse<ReviewDto>>(this.baseUrl, request).pipe(
      map((res) => res.data)
    );
  }

  getReviewsForUser(userId: string, page: number, size: number): Observable<PageResponse<ReviewDto>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<ReviewDto>>>(`${this.baseUrl}/user/${userId}`, { params }).pipe(
      map((res) => res.data)
    );
  }

  getAverageRating(userId: string): Observable<number | null> {
    return this.http.get<ApiResponse<number | null>>(`${this.baseUrl}/user/${userId}/rating`).pipe(
      map((res) => res.data)
    );
  }
}