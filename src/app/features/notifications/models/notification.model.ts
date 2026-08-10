export type NotificationType =
  | 'APPLICATION_RECEIVED'
  | 'APPLICATION_ACCEPTED'
  | 'APPLICATION_REJECTED'
  | 'PROJECT_AWARDED'
  | 'NEW_MESSAGE'
  | 'REVIEW_RECEIVED'
  | 'ACCOUNT_VERIFIED';

export interface NotificationDto {
  id: string;
  type: NotificationType;
  title: string;
  body: string | null;
  read: boolean;
  createdAt: string;
}