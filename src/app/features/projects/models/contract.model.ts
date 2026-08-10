export type ContractStatus = 'ACTIVE' | 'COMPLETED' | 'DISPUTED' | 'CANCELLED';

export interface ContractDto {
  id: string;
  projectId: string;
  projectTitle: string;
  clientId: string;
  clientName: string;
  freelancerId: string;
  freelancerName: string;
  agreedRate: number | null;
  status: ContractStatus;
  startedAt: string;
  completedAt: string | null;
  createdAt: string;
}