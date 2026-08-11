import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TokenStorageService } from '../../../core/services/token-storage.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard-home.component.html',
})
export class DashboardHomeComponent {
  private tokenStorage = inject(TokenStorageService);
  currentUser = this.tokenStorage.currentUser;
}