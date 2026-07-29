import { Component, inject } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './toast-container.component.html',
})
export class ToastContainerComponent {
  toastService = inject(ToastService);

  icons: Record<string, string> = {
    error: 'circle-x',
    warning: 'triangle-alert',
    info: 'info',
    success: 'circle-check',
  };

  styles: Record<string, string> = {
    error: 'border-danger/20 bg-surface-900',
    warning: 'border-warning/20 bg-surface-900',
    info: 'border-info/20 bg-surface-900',
    success: 'border-accent/20 bg-surface-900',
  };

  iconColor: Record<string, string> = {
    error: 'text-danger',
    warning: 'text-warning',
    info: 'text-info',
    success: 'text-accent',
  };
}