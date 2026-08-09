import { Component, input, output } from '@angular/core';
import { ProjectStatus } from '../../models/project.model';

@Component({
  selector: 'app-project-filters',
  standalone: true,
  templateUrl: './project-filters.component.html',
})
export class ProjectFiltersComponent {
  selected = input<ProjectStatus | undefined>();
  statusChange = output<ProjectStatus | undefined>();

  options: { label: string; value: ProjectStatus | undefined }[] = [
    { label: 'Tous', value: undefined },
    { label: 'Ouvert', value: 'OPEN' },
    { label: 'En cours', value: 'IN_PROGRESS' },
    { label: 'Terminé', value: 'COMPLETED' },
  ];
}