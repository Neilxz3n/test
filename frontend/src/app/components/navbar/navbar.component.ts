import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar" [class.dark]="themeService.isDark">
      <div class="nav-brand">
        <a routerLink="/" class="brand-link">
          <span class="brand-icon">🎓</span>
          <span class="brand-text">Campus Lost & Found</span>
        </a>
      </div>
      <div class="nav-links" [class.open]="menuOpen">
        @if (authService.isLoggedIn) {
          <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
          <a routerLink="/lost-items" routerLinkActive="active">Lost Items</a>
          <a routerLink="/found-items" routerLinkActive="active">Found Items</a>
          <a routerLink="/claims" routerLinkActive="active">Claims</a>
          <a routerLink="/notifications" routerLinkActive="active">Notifications</a>
          @if (authService.currentUser?.role === 'admin') {
            <a routerLink="/admin" routerLinkActive="active">Admin</a>
          }
        } @else {
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
        }
      </div>
      <div class="nav-actions">
        <button class="theme-toggle" (click)="themeService.toggle()" title="Toggle theme">
          {{ themeService.isDark ? '☀️' : '🌙' }}
        </button>
        @if (authService.isLoggedIn) {
          <a routerLink="/profile" class="profile-link">{{ authService.currentUser?.full_name }}</a>
          <button class="btn-logout" (click)="logout()">Logout</button>
        } @else {
          <a routerLink="/login" class="btn-login">Login</a>
          <a routerLink="/register" class="btn-register">Register</a>
        }
        <button class="menu-toggle" (click)="menuOpen = !menuOpen">☰</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 30px;
      background: rgba(255,255,255,0.9);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(0,0,0,0.05);
      box-shadow: 0 2px 20px rgba(0,0,0,0.05);
    }
    .navbar.dark {
      background: rgba(30,30,40,0.95);
      border-bottom-color: rgba(255,255,255,0.05);
    }
    .brand-link {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      font-weight: 700;
      font-size: 18px;
      color: #1e293b;
    }
    .dark .brand-link { color: #f1f5f9; }
    .brand-icon { font-size: 24px; }
    .nav-links {
      display: flex;
      gap: 8px;
    }
    .nav-links a {
      padding: 8px 16px;
      border-radius: 8px;
      text-decoration: none;
      color: #475569;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s;
    }
    .dark .nav-links a { color: #94a3b8; }
    .nav-links a:hover, .nav-links a.active {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .theme-toggle {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      padding: 4px;
    }
    .profile-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
      font-size: 14px;
    }
    .btn-logout, .btn-login, .btn-register {
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      border: none;
      transition: all 0.2s;
    }
    .btn-login {
      color: #667eea;
      background: rgba(102,126,234,0.1);
    }
    .btn-register {
      color: white;
      background: linear-gradient(135deg, #667eea, #764ba2);
    }
    .btn-logout {
      color: #ef4444;
      background: rgba(239,68,68,0.1);
    }
    .menu-toggle {
      display: none;
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
    }
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .nav-links.open {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 60px;
        left: 0;
        right: 0;
        background: white;
        padding: 16px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.1);
      }
      .dark .nav-links.open { background: #1e1e2e; }
      .menu-toggle { display: block; }
      .profile-link { display: none; }
    }
  `]
})
export class NavbarComponent {
  menuOpen = false;
  constructor(
    public authService: AuthService,
    public themeService: ThemeService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
