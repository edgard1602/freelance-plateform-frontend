export type ApplicationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN';

export interface ApplicationDto {
  id: string;
  projectId: string;
  projectTitle: string;
  freelancerId: string;
  freelancerName: string;
  coverLetter: string | null;
  proposedRate: number | null;
  status: ApplicationStatus;
  createdAt: string;
}

export interface CreateApplicationRequest {
  projectId: string;
  coverLetter?: string;
  proposedRate?: number;
}