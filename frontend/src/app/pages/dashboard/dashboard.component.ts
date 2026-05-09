import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { DashboardStats } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">
      <div class="dash-header">
        <h1>Welcome, {{ authService.currentUser?.full_name }}!</h1>
        <p>Here's your campus lost & found overview</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card lost">
          <div class="stat-icon">📦</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats?.totalLost || 0 }}</span>
            <span class="stat-label">Lost Items</span>
          </div>
        </div>
        <div class="stat-card found">
          <div class="stat-icon">🔍</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats?.totalFound || 0 }}</span>
            <span class="stat-label">Found Items</span>
          </div>
        </div>
        <div class="stat-card claimed">
          <div class="stat-icon">✅</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats?.totalClaimed || 0 }}</span>
            <span class="stat-label">Claimed</span>
          </div>
        </div>
        <div class="stat-card pending">
          <div class="stat-icon">⏳</div>
          <div class="stat-info">
            <span class="stat-value">{{ stats?.pendingClaims || 0 }}</span>
            <span class="stat-label">Pending Claims</span>
          </div>
        </div>
      </div>

      <div class="actions-section">
        <h2>Quick Actions</h2>
        <div class="action-grid">
          <a routerLink="/lost-items" class="action-card">
            <span class="action-icon">📝</span>
            <span>Report Lost Item</span>
          </a>
          <a routerLink="/found-items" class="action-card">
            <span class="action-icon">📋</span>
            <span>Report Found Item</span>
          </a>
          <a routerLink="/claims" class="action-card">
            <span class="action-icon">📄</span>
            <span>View Claims</span>
          </a>
          <a routerLink="/notifications" class="action-card">
            <span class="action-icon">🔔</span>
            <span>Notifications</span>
          </a>
        </div>
      </div>

      <div class="activity-section">
        <h2>Recent Activity</h2>
        @if (activities.length === 0) {
          <p class="no-data">No recent activity yet. Start by reporting a lost or found item!</p>
        }
        @for (activity of activities; track $index) {
          <div class="activity-item">
            <span class="activity-type" [class]="activity.type">{{ activity.type }}</span>
            <span class="activity-name">{{ activity.item_name }}</span>
            <span class="activity-date">{{ activity.created_at | date:'short' }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 30px; max-width: 1200px; margin: 0 auto; }
    .dash-header { margin-bottom: 30px; }
    .dash-header h1 { font-size: 28px; color: #1e293b; margin-bottom: 8px; }
    .dash-header p { color: #64748b; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-bottom: 40px; }
    .stat-card {
      padding: 24px;
      border-radius: 16px;
      background: white;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
      transition: transform 0.2s;
    }
    .stat-card:hover { transform: translateY(-3px); }
    .stat-card.lost { border-left: 4px solid #ef4444; }
    .stat-card.found { border-left: 4px solid #3b82f6; }
    .stat-card.claimed { border-left: 4px solid #10b981; }
    .stat-card.pending { border-left: 4px solid #f59e0b; }
    .stat-icon { font-size: 32px; }
    .stat-value { display: block; font-size: 28px; font-weight: 800; color: #1e293b; }
    .stat-label { color: #64748b; font-size: 14px; }
    .actions-section, .activity-section { margin-bottom: 40px; }
    .actions-section h2, .activity-section h2 { font-size: 20px; color: #1e293b; margin-bottom: 20px; }
    .action-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
    .action-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      padding: 24px;
      background: white;
      border-radius: 16px;
      text-decoration: none;
      color: #1e293b;
      font-weight: 500;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      transition: all 0.2s;
    }
    .action-card:hover { transform: translateY(-3px); box-shadow: 0 8px 30px rgba(102,126,234,0.15); }
    .action-icon { font-size: 32px; }
    .activity-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px 20px;
      background: white;
      border-radius: 12px;
      margin-bottom: 10px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.04);
    }
    .activity-type {
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .activity-type.lost { background: #fef2f2; color: #ef4444; }
    .activity-type.found { background: #eff6ff; color: #3b82f6; }
    .activity-type.claim { background: #f0fdf4; color: #10b981; }
    .activity-name { flex: 1; color: #334155; }
    .activity-date { color: #94a3b8; font-size: 13px; }
    .no-data { color: #94a3b8; font-style: italic; }
  `]
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  activities: any[] = [];

  constructor(public authService: AuthService, private api: ApiService) {}

  ngOnInit(): void {
    this.api.getDashboardStats().subscribe({
      next: (data) => this.stats = data,
      error: () => {}
    });
    this.api.getRecentActivity().subscribe({
      next: (data: any) => this.activities = data,
      error: () => {}
    });
  }
}
