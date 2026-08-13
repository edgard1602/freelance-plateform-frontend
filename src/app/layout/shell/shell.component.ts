import { Component, inject, computed, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule, LayoutDashboard, Search, FolderOpen, Inbox,
  FileText, MessageSquare, Bell, LogOut, User, Plus, Sun, Moon, ShieldCheck, Users
} from 'lucide-angular';
import { TokenStorageService } from '../../core/services/token-storage.service';
import { AuthService } from '../../features/auth/services/auth.service';
import { NotificationService } from '../../features/notifications/services/notification.service';
import { ThemeService } from '../../core/services/theme.service';
import { MessagingService } from '../../features/messaging/services/messaging.service';

interface NavItem {
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterLink, RouterOutlet, RouterLinkActive, LucideAngularModule],
  templateUrl: './shell.component.html',
})
export class ShellComponent implements OnInit {
  private tokenStorage = inject(TokenStorageService);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private themeService = inject(ThemeService);
  private messagingService = inject(MessagingService);

  readonly LayoutDashboard = LayoutDashboard;
  readonly MessageSquare = MessageSquare;
  readonly Bell = Bell;
  readonly LogOut = LogOut;
  readonly User = User;
  readonly Sun = Sun;
  readonly Moon = Moon;

  currentUser = this.tokenStorage.currentUser;
  unreadCount = this.notificationService.unreadCount;
  unreadMessages = this.messagingService.unreadTotal;
  theme = this.themeService.theme;

  navItems = computed<NavItem[]>(() => {
    const role = this.currentUser()?.role;

    const items: NavItem[] = [
      { label: 'Tableau de bord', path: '/dashboard', icon: LayoutDashboard, exact: true },
      { label: 'Catalogue', path: '/projects', icon: Search, exact: true },
    ];

    if (role === 'CLIENT') {
      items.push(
        { label: 'Mes projets', path: '/projects/my', icon: FolderOpen },
        { label: 'Nouveau projet', path: '/projects/create', icon: Plus },
      );
    } else if (role === 'FREELANCER') {
      items.push(
        { label: 'Mes candidatures', path: '/projects/my-applications', icon: Inbox },
      );
    } else if (role === 'ADMIN') {
      items.push(
        { label: 'Administration', path: '/admin/dashboard', icon: ShieldCheck },
        { label: 'Utilisateurs', path: '/admin/users', icon: Users },
        { label: 'Modération', path: '/admin/projects', icon: FolderOpen },
      );
      return items;
    }

    items.push(
      { label: 'Contrats', path: '/contracts/my', icon: FileText },
    );

    return items;
  });

  ngOnInit(): void {
    this.notificationService.refreshUnreadCount();
  }

  onLogout(): void {
    this.authService.logout();
  }

  onToggleTheme(): void {
    this.themeService.toggle();
  }
}