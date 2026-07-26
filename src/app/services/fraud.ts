import { Service, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';

export interface FraudCheckResult {
  status: 'safe' | 'danger' | 'error';
  prediction: number;
  message: string;
  risk: string;
  probability: number;
}

interface FraudRequest {
  type: string;
  amount: number;
  oldbalanceOrg: number;
  newbalanceOrig: number;
}

@Service()
export class FraudService {
  private readonly http = inject(HttpClient);

  check(payload: FraudRequest): Observable<FraudCheckResult> {
    return this.http.post<FraudCheckResult>(`${environment.apiUrl}/fraud/check/`, payload).pipe(
      catchError(this.handleError),
    );
  }

  private handleError(error: HttpErrorResponse) {
    const message = error.error?.message ?? 'Une erreur inattendue est survenue.';
    return throwError(() => new Error(message));
  }
}
