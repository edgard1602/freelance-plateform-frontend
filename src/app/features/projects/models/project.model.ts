export type ProjectStatus = 'DRAFT' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface ProjectDto {
  id: string;
  title: string;
  description: string;
  budgetMin: number | null;
  budgetMax: number | null;
  deadline: string | null;
  status: ProjectStatus;
  clientId: string;
  clientName: string;
  skills: string[];
  createdAt: string;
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

export interface CreateProjectRequest {
  title: string;
  description: string;
  budgetMin?: number | null;
  budgetMax?: number | null;
  deadline?: string | null;
  skillIds?: string[];
}