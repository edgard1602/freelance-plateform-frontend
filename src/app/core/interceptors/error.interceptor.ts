import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';
import { resolveErrorMeta } from '../models/error-code.enum';

const SILENT_CODES = new Set(['AUTH_002']);

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const code = error.error?.code;

      if (error.status === 0) {
        toast.error('Impossible de contacter le serveur. Vérifiez votre connexion.');
        return throwError(() => error);
      }

      if (!SILENT_CODES.has(code)) {
        const { message, severity } = resolveErrorMeta(code);
        if (severity === 'error') toast.error(message);
        else if (severity === 'warning') toast.warning(message);
        else toast.info(message);
      }

      return throwError(() => error);
    })
  );
};