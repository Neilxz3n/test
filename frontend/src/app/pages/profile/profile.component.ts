import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="profile-card">
        <div class="profile-header">
          <div class="avatar">{{ user?.full_name?.charAt(0) || '?' }}</div>
          <h2>{{ user?.full_name }}</h2>
          <p class="email">{{ user?.email }}</p>
          <span class="role-badge">{{ user?.role }}</span>
        </div>
        <div class="profile-info">
          <div class="info-item">
            <span class="info-label">Member Since</span>
            <span class="info-value">{{ user?.created_at | date:'mediumDate' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Role</span>
            <span class="info-value">{{ user?.role | titlecase }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 30px; max-width: 600px; margin: 0 auto; }
    .profile-card { background: white; border-radius: 24px; padding: 40px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); text-align: center; }
    .profile-header { margin-bottom: 30px; }
    .avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      font-size: 32px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 16px;
    }
    .profile-header h2 { color: #1e293b; margin-bottom: 4px; }
    .email { color: #64748b; font-size: 14px; margin-bottom: 12px; }
    .role-badge { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 4px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: capitalize; }
    .profile-info { border-top: 1px solid #f1f5f9; padding-top: 24px; }
    .info-item { display: flex; justify-content: space-between; padding: 12px 0; }
    .info-label { color: #64748b; font-size: 14px; }
    .info-value { color: #1e293b; font-weight: 500; }
  `]
})
export class ProfileComponent implements OnInit {
  user: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.currentUser;
    this.authService.getProfile().subscribe({
      next: (data) => this.user = data
    });
  }
}
