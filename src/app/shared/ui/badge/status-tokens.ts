import { ProjectStatus } from '../../../features/projects/models/project.model';
import { ApplicationStatus } from '../../../features/projects/models/application.model';
import { ContractStatus } from '../../../features/contracts/models/contract.model';


export const PROJECT_STATUS_TOKENS: Record<ProjectStatus, { label: string; class: string }> = {
  DRAFT: { label: 'Brouillon', class: 'bg-surface-800 text-ink-muted border-surface-700' },
  OPEN: { label: 'Ouvert', class: 'bg-accent-soft text-accent border-accent/20' },
  IN_PROGRESS: { label: 'En cours', class: 'bg-info-soft text-info border-info/20' },
  COMPLETED: { label: 'Terminé', class: 'bg-accent-soft text-accent border-accent/20' },
  CANCELLED: { label: 'Annulé', class: 'bg-surface-800 text-ink-muted border-surface-700' },
};

export const APPLICATION_STATUS_TOKENS: Record<ApplicationStatus, { label: string; class: string }> = {
  PENDING: { label: 'En attente', class: 'bg-surface-800 text-ink-muted border-surface-700' },
  ACCEPTED: { label: 'Acceptée', class: 'bg-accent-soft text-accent border-accent/20' },
  REJECTED: { label: 'Refusée', class: 'bg-surface-800 text-ink-muted border-surface-700' },
  WITHDRAWN: { label: 'Retirée', class: 'bg-surface-800 text-ink-muted border-surface-700' },
};

export const CONTRACT_STATUS_TOKENS: Record<ContractStatus, { label: string; class: string }> = {
  ACTIVE: { label: 'En cours', class: 'bg-info-soft text-info border-info/20' },
  COMPLETED: { label: 'Terminé', class: 'bg-accent-soft text-accent border-accent/20' },
  DISPUTED: { label: 'Litige', class: 'bg-danger-soft text-danger border-danger/20' },
  CANCELLED: { label: 'Annulé', class: 'bg-surface-800 text-ink-muted border-surface-700' },
};