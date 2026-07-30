import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProjectDto } from '../../models/project.model';
import { PROJECT_STATUS_TOKENS } from '../../../../shared/ui/badge/status-tokens';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './project-card.component.html',
})
export class ProjectCardComponent {
  project = input.required<ProjectDto>();
  statusTokens = PROJECT_STATUS_TOKENS;
}