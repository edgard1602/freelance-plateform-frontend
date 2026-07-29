import { Injectable, signal } from '@angular/core';
import { ToastSeverity } from '../models/error-code.enum';

export interface Toast {
  id: string;
  message: string;
  severity: ToastSeverity;
  duration: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  private push(message: string, severity: ToastSeverity, duration = 4500): void {
    const id = crypto.randomUUID();
    this._toasts.update(list => [...list, { id, message, severity, duration }]);
    setTimeout(() => this.dismiss(id), duration);
  }

  success(message: string): void { this.push(message, 'success'); }
  error(message: string): void { this.push(message, 'error', 6000); }
  warning(message: string): void { this.push(message, 'warning', 5000); }
  info(message: string): void { this.push(message, 'info'); }

  dismiss(id: string): void {
    this._toasts.update(list => list.filter(t => t.id !== id));
  }
}