export interface User {
  id: number;
  full_name: string;
  email: string;
  role: 'student' | 'faculty' | 'admin';
  avatar?: string;
  created_at?: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface LostItem {
  id: number;
  user_id: number;
  item_name: string;
  category?: string;
  description?: string;
  location?: string;
  date_lost?: string;
  department?: string;
  campus?: string;
  contact_info?: string;
  image?: string;
  status: 'pending' | 'matched' | 'claimed';
  reporter_name?: string;
  created_at?: string;
}

export interface FoundItem {
  id: number;
  user_id: number;
  item_name: string;
  category?: string;
  description?: string;
  location?: string;
  date_found?: string;
  department?: string;
  campus?: string;
  finder_info?: string;
  image?: string;
  status: 'pending' | 'matched' | 'claimed';
  reporter_name?: string;
  created_at?: string;
}

export interface Claim {
  id: number;
  lost_item_id?: number;
  found_item_id?: number;
  claimant_id: number;
  description?: string;
  status: 'pending' | 'approved' | 'rejected';
  claimant_name?: string;
  claimant_email?: string;
  lost_item_name?: string;
  found_item_name?: string;
  created_at?: string;
}

export interface Notification {
  id: number;
  user_id: number;
  title: string;
  message?: string;
  is_read: boolean;
  created_at?: string;
}

export interface DashboardStats {
  totalLost: number;
  totalFound: number;
  totalClaimed: number;
  pendingClaims: number;
  totalUsers: number;
}
