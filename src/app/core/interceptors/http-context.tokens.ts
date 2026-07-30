// src/app/core/interceptors/http-context.tokens.ts
import { HttpContextToken } from '@angular/common/http';

/** Quand true, error.interceptor n'affiche aucun toast pour cette requête */
export const SKIP_ERROR_TOAST = new HttpContextToken<boolean>(() => false);