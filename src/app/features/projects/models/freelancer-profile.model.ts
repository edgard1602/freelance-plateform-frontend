import { SkillDto } from '../../projects/models/skill.model';

export interface FreelancerProfileDto {
  bio: string | null;
  hourlyRate: number | null;
  availability: boolean;
  experienceYears: number | null;
  portfolioUrl: string | null;
  location: string | null;
  completedJobs: number;
  avgRating: number | null;
  totalReviews: number;
  skills: SkillDto[];
}

export interface UpdateFreelancerProfileRequest {
  bio?: string;
  hourlyRate?: number | null;
  availability: boolean;
  experienceYears?: number | null;
  portfolioUrl?: string;
  location?: string;
  skillIds?: string[];
}