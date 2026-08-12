import { UserRole } from '../../../core/models/user.model';
import { FreelancerProfileDto } from './freelancer-profile.model';


export interface PublicProfileDto {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: UserRole;
  avatarUrl: string | null;
  memberSince: string;
  freelancerProfile: FreelancerProfileDto | null;
  avgRating: number | null;
  totalReviews: number;
}