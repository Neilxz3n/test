import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LostItem, FoundItem, Claim, Notification, DashboardStats } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Lost Items
  getLostItems(filters?: Record<string, string>): Observable<LostItem[]> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) params = params.set(key, filters[key]);
      });
    }
    return this.http.get<LostItem[]>(`${this.apiUrl}/lost-items`, { params });
  }

  getLostItem(id: number): Observable<LostItem> {
    return this.http.get<LostItem>(`${this.apiUrl}/lost-items/${id}`);
  }

  createLostItem(data: FormData): Observable<{ message: string; id: number }> {
    return this.http.post<{ message: string; id: number }>(`${this.apiUrl}/lost-items`, data);
  }

  getMyLostItems(): Observable<LostItem[]> {
    return this.http.get<LostItem[]>(`${this.apiUrl}/lost-items/my`);
  }

  // Found Items
  getFoundItems(filters?: Record<string, string>): Observable<FoundItem[]> {
    let params = new HttpParams();
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) params = params.set(key, filters[key]);
      });
    }
    return this.http.get<FoundItem[]>(`${this.apiUrl}/found-items`, { params });
  }

  getFoundItem(id: number): Observable<FoundItem> {
    return this.http.get<FoundItem>(`${this.apiUrl}/found-items/${id}`);
  }

  createFoundItem(data: FormData): Observable<{ message: string; id: number }> {
    return this.http.post<{ message: string; id: number }>(`${this.apiUrl}/found-items`, data);
  }

  getMyFoundItems(): Observable<FoundItem[]> {
    return this.http.get<FoundItem[]>(`${this.apiUrl}/found-items/my`);
  }

  // Claims
  getClaims(): Observable<Claim[]> {
    return this.http.get<Claim[]>(`${this.apiUrl}/claims`);
  }

  getMyClaims(): Observable<Claim[]> {
    return this.http.get<Claim[]>(`${this.apiUrl}/claims/my`);
  }

  createClaim(data: { lost_item_id?: number; found_item_id?: number; description: string }): Observable<{ message: string; id: number }> {
    return this.http.post<{ message: string; id: number }>(`${this.apiUrl}/claims`, data);
  }

  approveClaim(id: number): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/claims/${id}/approve`, {});
  }

  rejectClaim(id: number, reason: string): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/claims/${id}/reject`, { reason });
  }

  // Notifications
  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/notifications`);
  }

  getUnreadCount(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.apiUrl}/notifications/unread-count`);
  }

  markNotificationRead(id: number): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/notifications/${id}/read`, {});
  }

  // Dashboard
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/dashboard/stats`);
  }

  getRecentActivity(): Observable<unknown[]> {
    return this.http.get<unknown[]>(`${this.apiUrl}/dashboard/recent-activity`);
  }
}
