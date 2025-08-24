import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private router: Router) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMsg = '';

        if (error.error instanceof ErrorEvent) {
          // Client-side error (network issue, etc.)
          errorMsg = `Client-side error: ${error.error.message}`;
        } else {
          // Server-side error (API error)
          errorMsg = `Error Code: ${error.status}, Message: ${error.message}`;

          // Example: redirect to login on 401
          if (error.status === 401) {
            this.router.navigate(['/login']);
          }

          // Example: show a friendly page on 500
          if (error.status === 500) {
            console.error('Internal server error. Please try again later.');
          }
        }

        console.error(errorMsg);
        return throwError(() => error); // rethrow so components can handle if needed
      })
    );
  }
}
