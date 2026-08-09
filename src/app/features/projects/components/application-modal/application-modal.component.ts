import { Component, inject, input, output, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { LucideAngularModule, X, Send, LoaderCircle } from 'lucide-angular';
import { ApplicationService } from '../../services/application.service';
import { ApplicationDto } from '../../models/application.model';

@Component({
  selector: 'app-application-modal',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './application-modal.component.html',
})
export class ApplicationModalComponent {
  private applicationService = inject(ApplicationService);

  readonly X = X;
  readonly Send = Send;
  readonly LoaderCircle = LoaderCircle;

  projectId = input.required<string>();

  closed = output<void>();
  applied = output<ApplicationDto>();
  alreadyApplied = output<void>();

  coverLetter = signal('');
  proposedRate = signal<number | null>(null);
  submitting = signal(false);
  applicationExists = signal(false);

  onCoverLetterInput(event: Event): void {
    this.coverLetter.set((event.target as HTMLTextAreaElement).value);
  }

  onProposedRateInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.proposedRate.set(value ? Number(value) : null);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    if (this.submitting() || this.applicationExists()) return;
    this.submitting.set(true);

    this.applicationService.apply({
      projectId: this.projectId(),
      coverLetter: this.coverLetter().trim() || undefined,
      proposedRate: this.proposedRate() ?? undefined,
    }).subscribe({
      next: (application) => {
        this.applied.emit(application);
      },
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        if (err.error?.code === 'APP_002') {
          this.applicationExists.set(true);
          this.alreadyApplied.emit();
        }
      },
    });
  }

  close(): void {
    this.closed.emit();
  }
}