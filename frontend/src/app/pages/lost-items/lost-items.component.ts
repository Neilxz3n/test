import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { LostItem } from '../../models/models';

@Component({
  selector: 'app-lost-items',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Lost Items</h1>
        <button class="btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancel' : '+ Report Lost Item' }}
        </button>
      </div>

      @if (showForm) {
        <div class="form-card">
          <h3>Report a Lost Item</h3>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="form-row">
              <div class="form-group">
                <label>Item Name *</label>
                <input type="text" formControlName="item_name" placeholder="e.g., Blue Backpack">
              </div>
              <div class="form-group">
                <label>Category</label>
                <select formControlName="category">
                  <option value="">Select category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Books">Books</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Documents">Documents</option>
                  <option value="Keys">Keys</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea formControlName="description" rows="3" placeholder="Describe the item..."></textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Last Seen Location</label>
                <input type="text" formControlName="location" placeholder="e.g., Library 2nd Floor">
              </div>
              <div class="form-group">
                <label>Date Lost</label>
                <input type="date" formControlName="date_lost">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Department</label>
                <input type="text" formControlName="department" placeholder="e.g., Computer Science">
              </div>
              <div class="form-group">
                <label>Contact Info</label>
                <input type="text" formControlName="contact_info" placeholder="Phone or email">
              </div>
            </div>
            <button type="submit" class="btn-submit" [disabled]="form.invalid || loading">
              {{ loading ? 'Submitting...' : 'Submit Report' }}
            </button>
          </form>
        </div>
      }

      <div class="items-grid">
        @for (item of items; track item.id) {
          <div class="item-card">
            <div class="item-header">
              <span class="item-category">{{ item.category || 'General' }}</span>
              <span class="item-status" [class]="item.status">{{ item.status }}</span>
            </div>
            <h3 class="item-name">{{ item.item_name }}</h3>
            <p class="item-desc">{{ item.description || 'No description' }}</p>
            <div class="item-meta">
              <span>📍 {{ item.location || 'Unknown' }}</span>
              <span>📅 {{ item.date_lost | date:'mediumDate' }}</span>
            </div>
            <div class="item-footer">
              <span class="reporter">By: {{ item.reporter_name }}</span>
            </div>
          </div>
        }
        @if (items.length === 0) {
          <p class="no-items">No lost items reported yet.</p>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 30px; max-width: 1200px; margin: 0 auto; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
    .page-header h1 { font-size: 28px; color: #1e293b; }
    .btn-primary {
      padding: 12px 24px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s;
    }
    .btn-primary:hover { transform: translateY(-2px); }
    .form-card {
      background: white;
      border-radius: 16px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
    }
    .form-card h3 { margin-bottom: 20px; color: #1e293b; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 16px; }
    .form-group label { display: block; margin-bottom: 6px; font-size: 14px; font-weight: 500; color: #334155; }
    .form-group input, .form-group select, .form-group textarea {
      width: 100%;
      padding: 10px 14px;
      border: 2px solid #e2e8f0;
      border-radius: 10px;
      font-size: 14px;
      box-sizing: border-box;
      transition: border-color 0.2s;
    }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #667eea; outline: none; }
    .btn-submit {
      padding: 12px 32px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-submit:disabled { opacity: 0.6; }
    .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
    .item-card {
      background: white;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
      transition: transform 0.2s;
    }
    .item-card:hover { transform: translateY(-3px); }
    .item-header { display: flex; justify-content: space-between; margin-bottom: 12px; }
    .item-category { font-size: 12px; padding: 4px 10px; background: #eff6ff; color: #3b82f6; border-radius: 6px; font-weight: 500; }
    .item-status { font-size: 12px; padding: 4px 10px; border-radius: 6px; font-weight: 600; text-transform: capitalize; }
    .item-status.pending { background: #fef3c7; color: #d97706; }
    .item-status.matched { background: #dbeafe; color: #2563eb; }
    .item-status.claimed { background: #d1fae5; color: #059669; }
    .item-name { font-size: 18px; color: #1e293b; margin-bottom: 8px; }
    .item-desc { color: #64748b; font-size: 14px; margin-bottom: 12px; line-height: 1.5; }
    .item-meta { display: flex; gap: 16px; font-size: 13px; color: #94a3b8; margin-bottom: 12px; }
    .item-footer { border-top: 1px solid #f1f5f9; padding-top: 12px; }
    .reporter { font-size: 13px; color: #64748b; }
    .no-items { color: #94a3b8; font-style: italic; grid-column: 1/-1; text-align: center; padding: 40px; }
    @media (max-width: 768px) {
      .form-row { grid-template-columns: 1fr; }
      .page-header { flex-direction: column; gap: 16px; align-items: flex-start; }
    }
  `]
})
export class LostItemsComponent implements OnInit {
  items: LostItem[] = [];
  form: FormGroup;
  showForm = false;
  loading = false;

  constructor(private api: ApiService, private fb: FormBuilder, private toast: ToastService) {
    this.form = this.fb.group({
      item_name: ['', Validators.required],
      category: [''],
      description: [''],
      location: [''],
      date_lost: [''],
      department: [''],
      contact_info: ['']
    });
  }

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.api.getLostItems().subscribe({
      next: (data) => this.items = data,
      error: () => this.toast.error('Failed to load items')
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const formData = new FormData();
    Object.keys(this.form.value).forEach(key => {
      if (this.form.value[key]) formData.append(key, this.form.value[key]);
    });
    this.api.createLostItem(formData).subscribe({
      next: () => {
        this.toast.success('Lost item reported!');
        this.showForm = false;
        this.form.reset();
        this.loadItems();
        this.loading = false;
      },
      error: () => {
        this.toast.error('Failed to report item');
        this.loading = false;
      }
    });
  }
}
