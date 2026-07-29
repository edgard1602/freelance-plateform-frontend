export type UserRole = 'CLIENT' | 'FREELANCER' | 'ADMIN';

export interface UserDto {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}