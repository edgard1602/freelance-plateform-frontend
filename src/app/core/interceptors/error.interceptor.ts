// src/app/core/interceptors/error.interceptor.ts
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';
import { resolveErrorMeta } from '../models/error-code.enum';
import { SKIP_ERROR_TOAST } from './http-context.tokens';

const SILENT_CODES = new Set(['AUTH_002']);

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Requête explicitement marquée comme silencieuse (ex: bootstrap de session) — pas de toast du tout
      if (req.context.get(SKIP_ERROR_TOAST)) {
        return throwError(() => error);
      }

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