import { UserRole, UserStatus } from '../../../core/models/user.model';

export interface AdminStatsDto {
  totalUsers: number;
  totalClients: number;
  totalFreelancers: number;
  totalProjects: number;
  openProjects: number;
  totalContracts: number;
  activeContracts: number;
  completedContracts: number;
  totalRevenue: number;
}

export interface AdminUserDto {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  status: UserStatus;
  emailVerified: boolean;
  createdAt: string;
}