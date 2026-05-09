import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Notification } from '../../models/models';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Notifications</h1>
        <span class="unread-badge" *ngIf="unreadCount > 0">{{ unreadCount }} unread</span>
      </div>
      <div class="notifications-list">
        @for (n of notifications; track n.id) {
          <div class="notif-card" [class.unread]="!n.is_read" (click)="markRead(n)">
            <div class="notif-icon">{{ n.is_read ? '📬' : '📩' }}</div>
            <div class="notif-content">
              <h4>{{ n.title }}</h4>
              <p>{{ n.message }}</p>
              <span class="notif-date">{{ n.created_at | date:'medium' }}</span>
            </div>
          </div>
        }
        @if (notifications.length === 0) {
          <p class="no-data">No notifications yet.</p>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 30px; max-width: 800px; margin: 0 auto; }
    .page-header { display: flex; align-items: center; gap: 16px; margin-bottom: 30px; }
    .page-header h1 { font-size: 28px; color: #1e293b; }
    .unread-badge { background: #ef4444; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .notif-card {
      display: flex;
      gap: 16px;
      padding: 20px;
      background: white;
      border-radius: 12px;
      margin-bottom: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
      cursor: pointer;
      transition: all 0.2s;
    }
    .notif-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
    .notif-card.unread { border-left: 4px solid #667eea; background: #f8faff; }
    .notif-icon { font-size: 24px; }
    .notif-content h4 { color: #1e293b; margin-bottom: 4px; }
    .notif-content p { color: #64748b; font-size: 14px; margin-bottom: 8px; }
    .notif-date { font-size: 12px; color: #94a3b8; }
    .no-data { color: #94a3b8; text-align: center; padding: 40px; }
  `]
})
export class NotificationsComponent implements OnInit {
  notifications: Notification[] = [];
  unreadCount = 0;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        this.unreadCount = data.filter(n => !n.is_read).length;
      }
    });
  }

  markRead(n: Notification): void {
    if (!n.is_read) {
      this.api.markNotificationRead(n.id).subscribe(() => {
        n.is_read = true;
        this.unreadCount--;
      });
    }
  }
}
