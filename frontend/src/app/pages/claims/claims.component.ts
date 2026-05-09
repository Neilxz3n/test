import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Claim } from '../../models/models';

@Component({
  selector: 'app-claims',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>{{ isAdmin ? 'Manage Claims' : 'My Claims' }}</h1>
      </div>

      <div class="claims-list">
        @for (claim of claims; track claim.id) {
          <div class="claim-card">
            <div class="claim-header">
              <span class="claim-item">{{ claim.lost_item_name || claim.found_item_name || 'Item' }}</span>
              <span class="claim-status" [class]="claim.status">{{ claim.status }}</span>
            </div>
            @if (isAdmin) {
              <p class="claim-by">Claimed by: {{ claim.claimant_name }} ({{ claim.claimant_email }})</p>
            }
            <p class="claim-desc">{{ claim.description || 'No description provided' }}</p>
            <div class="claim-footer">
              <span class="claim-date">{{ claim.created_at | date:'medium' }}</span>
              @if (isAdmin && claim.status === 'pending') {
                <div class="claim-actions">
                  <button class="btn-approve" (click)="approve(claim.id)">Approve</button>
                  <button class="btn-reject" (click)="reject(claim.id)">Reject</button>
                </div>
              }
            </div>
          </div>
        }
        @if (claims.length === 0) {
          <p class="no-data">No claims found.</p>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 30px; max-width: 1000px; margin: 0 auto; }
    .page-header h1 { font-size: 28px; color: #1e293b; margin-bottom: 30px; }
    .claim-card {
      background: white;
      border-radius: 16px;
      padding: 24px;
      margin-bottom: 16px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
    }
    .claim-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .claim-item { font-size: 18px; font-weight: 600; color: #1e293b; }
    .claim-status { padding: 4px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; text-transform: capitalize; }
    .claim-status.pending { background: #fef3c7; color: #d97706; }
    .claim-status.approved { background: #d1fae5; color: #059669; }
    .claim-status.rejected { background: #fef2f2; color: #ef4444; }
    .claim-by { font-size: 14px; color: #667eea; margin-bottom: 8px; }
    .claim-desc { color: #64748b; font-size: 14px; margin-bottom: 16px; }
    .claim-footer { display: flex; justify-content: space-between; align-items: center; }
    .claim-date { font-size: 13px; color: #94a3b8; }
    .claim-actions { display: flex; gap: 8px; }
    .btn-approve {
      padding: 8px 16px;
      background: #10b981;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
    }
    .btn-reject {
      padding: 8px 16px;
      background: #ef4444;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
    }
    .no-data { color: #94a3b8; text-align: center; padding: 40px; font-style: italic; }
  `]
})
export class ClaimsComponent implements OnInit {
  claims: Claim[] = [];
  isAdmin = false;

  constructor(private api: ApiService, private authService: AuthService, private toast: ToastService) {
    this.isAdmin = this.authService.currentUser?.role === 'admin';
  }

  ngOnInit(): void {
    this.loadClaims();
  }

  loadClaims(): void {
    const obs = this.isAdmin ? this.api.getClaims() : this.api.getMyClaims();
    obs.subscribe({
      next: (data) => this.claims = data,
      error: () => this.toast.error('Failed to load claims')
    });
  }

  approve(id: number): void {
    this.api.approveClaim(id).subscribe({
      next: () => { this.toast.success('Claim approved!'); this.loadClaims(); },
      error: () => this.toast.error('Failed to approve')
    });
  }

  reject(id: number): void {
    this.api.rejectClaim(id, 'Insufficient verification').subscribe({
      next: () => { this.toast.success('Claim rejected'); this.loadClaims(); },
      error: () => this.toast.error('Failed to reject')
    });
  }
}
