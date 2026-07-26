import { Service, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PredictionResult {
  predicted_class: string;
  confidence: number;
  probabilities: Record<string, number>;
}

interface ClassesResponse {
  classes: string[];
}

@Service()
export class Prediction {
  private readonly http = inject(HttpClient);

  getClasses(): Observable<string[]> {
    return this.http
      .get<ClassesResponse>(`${environment.apiUrl}/classes/`)
      .pipe(
        map((response) => response.classes),
        catchError(this.handleError),
      );
  }

  predict(file: File): Observable<PredictionResult> {
    const formData = new FormData();
    formData.append('image', file);

    return this.http
      .post<PredictionResult>(`${environment.apiUrl}/predict/`, formData)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    const message = error.error?.error ?? 'Une erreur inattendue est survenue.';
    return throwError(() => new Error(message));
  }
}
