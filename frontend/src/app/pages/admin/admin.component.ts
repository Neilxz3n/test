import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { DashboardStats } from '../../models/models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <h1>Admin Dashboard</h1>
      <div class="admin-stats">
        <div class="admin-card">
          <span class="card-icon">👥</span>
          <span class="card-value">{{ stats?.totalUsers || 0 }}</span>
          <span class="card-label">Total Users</span>
        </div>
        <div class="admin-card">
          <span class="card-icon">📦</span>
          <span class="card-value">{{ stats?.totalLost || 0 }}</span>
          <span class="card-label">Lost Items</span>
        </div>
        <div class="admin-card">
          <span class="card-icon">🔍</span>
          <span class="card-value">{{ stats?.totalFound || 0 }}</span>
          <span class="card-label">Found Items</span>
        </div>
        <div class="admin-card">
          <span class="card-icon">⏳</span>
          <span class="card-value">{{ stats?.pendingClaims || 0 }}</span>
          <span class="card-label">Pending Claims</span>
        </div>
      </div>
      <div class="admin-actions">
        <a routerLink="/claims" class="admin-link">Manage Claims</a>
        <a routerLink="/lost-items" class="admin-link">View Lost Items</a>
        <a routerLink="/found-items" class="admin-link">View Found Items</a>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 30px; max-width: 1000px; margin: 0 auto; }
    h1 { font-size: 28px; color: #1e293b; margin-bottom: 30px; }
    .admin-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 40px; }
    .admin-card {
      background: white;
      border-radius: 16px;
      padding: 24px;
      text-align: center;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
    }
    .card-icon { font-size: 32px; display: block; margin-bottom: 8px; }
    .card-value { display: block; font-size: 32px; font-weight: 800; color: #1e293b; }
    .card-label { color: #64748b; font-size: 14px; }
    .admin-actions { display: flex; gap: 16px; flex-wrap: wrap; }
    .admin-link {
      padding: 12px 24px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 600;
    }
  `]
})
export class AdminComponent implements OnInit {
  stats: DashboardStats | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getDashboardStats().subscribe({
      next: (data) => this.stats = data
    });
  }
}
