import { Routes } from '@angular/router';

export const MESSAGING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/messaging-layout/messaging-layout.component').then(m => m.MessagingLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./pages/no-conversation-selected/no-conversation-selected.component').then(m => m.NoConversationSelectedComponent) },
      { path: ':userId', loadComponent: () => import('./pages/chat-window/chat-window.component').then(m => m.ChatWindowComponent) },
    ],
  },
];