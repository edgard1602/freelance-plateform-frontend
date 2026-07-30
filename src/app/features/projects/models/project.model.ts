export type ProjectStatus = 'OPEN' | 'IN_PROGRESS' | 'CLOSED';

export interface ProjectDto {
  id: string;
  title: string;
  description: string;
  budget: number;
  status: ProjectStatus;
  skills: string[];
  clientName: string;
  createdAt: string;
  applicationsCount: number;
}

export interface ProjectFilters {
  query?: string;
  status?: ProjectStatus;
  skillIds?: string[];
  minBudget?: number;
  maxBudget?: number;
  page: number;
  size: number;
}