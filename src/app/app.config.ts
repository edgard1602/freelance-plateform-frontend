// src/app/app.config.ts
import { ApplicationConfig, APP_INITIALIZER, inject, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { LucideAngularModule, LoaderCircle, Search, Bell, MessageSquare, X, Star, Check, ChevronLeft, ChevronRight, SearchX, TriangleAlert, Info, CircleCheck, CircleX, Send, Plus, FolderOpen, Inbox, Clock, FileText, LayoutDashboard, LogOut, User, Sun, Moon, ShieldCheck, Users } from 'lucide-angular';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { AuthService } from './features/auth/services/auth.service';

function initializeAuth() {
  const authService = inject(AuthService);
  return () => firstValueFrom(authService.bootstrapSession());
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    { provide: APP_INITIALIZER, useFactory: initializeAuth, multi: true },
    importProvidersFrom(LucideAngularModule.pick({
      LoaderCircle, Search, Bell, MessageSquare, X, Star, Check,
      ChevronLeft, ChevronRight, SearchX, TriangleAlert, Info, CircleCheck, CircleX, Send,
      Plus, FolderOpen, Inbox, Clock, FileText, LayoutDashboard, LogOut, User, Sun, Moon, ShieldCheck, Users
    })),
  ],
};