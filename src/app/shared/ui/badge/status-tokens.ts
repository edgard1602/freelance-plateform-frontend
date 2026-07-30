import { ProjectStatus } from '../../../features/projects/models/project.model';

export const PROJECT_STATUS_TOKENS: Record<ProjectStatus, { label: string; class: string }> = {
  OPEN: { label: 'Ouvert', class: 'bg-accent-soft text-accent border-accent/20' },
  IN_PROGRESS: { label: 'En cours', class: 'bg-info-soft text-info border-info/20' },
  CLOSED: { label: 'Fermé', class: 'bg-surface-800 text-ink-muted border-surface-700' },
};