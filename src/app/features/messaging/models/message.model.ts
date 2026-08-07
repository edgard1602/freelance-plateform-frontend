export interface MessageDto {
  id: string;
  senderId: string;
  senderName?: string;
  receiverId: string;
  receiverName?: string;
  projectId?: string;

  content: string;

  read: boolean;

  createdAt: string;

  status?: 'SENDING' | 'SENT' | 'READ';
}

export interface ConversationSummary {
  userId: string;
  userName: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  online?: boolean;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}