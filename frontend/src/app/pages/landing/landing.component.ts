import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="landing">
      <section class="hero">
        <div class="hero-content">
          <h1>Campus Lost & Found<br><span class="highlight">Management System</span></h1>
          <p>A modern, intelligent platform for managing lost and found items across your campus. Report, track, and reclaim items with ease.</p>
          <div class="hero-buttons">
            <a routerLink="/register" class="btn-primary">Get Started</a>
            <a routerLink="/login" class="btn-secondary">Sign In</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="floating-card card-1">📱 Report Lost Items</div>
          <div class="floating-card card-2">🔍 Smart Matching</div>
          <div class="floating-card card-3">✅ Claim & Verify</div>
        </div>
      </section>

      <section class="features">
        <h2>Why Choose Our Platform?</h2>
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-icon">📋</div>
            <h3>Easy Reporting</h3>
            <p>Report lost or found items in seconds with our intuitive interface.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🤖</div>
            <h3>Smart Matching</h3>
            <p>AI-powered matching suggests potential matches based on category and description.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔔</div>
            <h3>Real-time Notifications</h3>
            <p>Get notified instantly when your item is found or a match is suggested.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📧</div>
            <h3>Email Alerts</h3>
            <p>Receive Gmail notifications for claim approvals and updates.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3>Secure Claims</h3>
            <p>Verified claim process ensures items reach their rightful owners.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>Analytics Dashboard</h3>
            <p>Track statistics and trends across your campus.</p>
          </div>
        </div>
      </section>

      <section class="stats">
        <div class="stat-item">
          <span class="stat-number">500+</span>
          <span class="stat-label">Items Recovered</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">95%</span>
          <span class="stat-label">Match Rate</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">1000+</span>
          <span class="stat-label">Active Users</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">24/7</span>
          <span class="stat-label">Availability</span>
        </div>
      </section>

      <footer class="footer">
        <p>&copy; 2024 Campus Lost & Found Management System. All rights reserved.</p>
      </footer>
    </div>
  `,
  styles: [`
    .landing { min-height: 100vh; }
    .hero {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 80px 60px;
      min-height: 80vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    .hero-content { max-width: 550px; }
    .hero-content h1 { font-size: 3rem; font-weight: 800; line-height: 1.2; margin-bottom: 20px; }
    .highlight { background: linear-gradient(to right, #fbbf24, #f59e0b); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero-content p { font-size: 1.1rem; opacity: 0.9; margin-bottom: 30px; line-height: 1.6; }
    .hero-buttons { display: flex; gap: 16px; }
    .btn-primary {
      padding: 14px 32px;
      background: white;
      color: #667eea;
      border-radius: 12px;
      font-weight: 600;
      text-decoration: none;
      transition: transform 0.2s;
    }
    .btn-primary:hover { transform: translateY(-2px); }
    .btn-secondary {
      padding: 14px 32px;
      border: 2px solid white;
      color: white;
      border-radius: 12px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
    }
    .btn-secondary:hover { background: rgba(255,255,255,0.1); }
    .hero-visual { position: relative; width: 400px; height: 300px; }
    .floating-card {
      position: absolute;
      padding: 16px 24px;
      background: rgba(255,255,255,0.15);
      backdrop-filter: blur(10px);
      border-radius: 12px;
      font-weight: 500;
      animation: float 3s ease-in-out infinite;
    }
    .card-1 { top: 0; left: 0; animation-delay: 0s; }
    .card-2 { top: 80px; left: 120px; animation-delay: 0.5s; }
    .card-3 { top: 160px; left: 40px; animation-delay: 1s; }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    .features { padding: 80px 60px; text-align: center; }
    .features h2 { font-size: 2rem; color: #1e293b; margin-bottom: 50px; }
    .feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; }
    .feature-card {
      padding: 30px;
      border-radius: 16px;
      background: white;
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
      transition: transform 0.2s;
    }
    .feature-card:hover { transform: translateY(-5px); }
    .feature-icon { font-size: 40px; margin-bottom: 16px; }
    .feature-card h3 { color: #1e293b; margin-bottom: 8px; }
    .feature-card p { color: #64748b; line-height: 1.5; }
    .stats {
      display: flex;
      justify-content: space-around;
      padding: 60px;
      background: linear-gradient(135deg, #1e293b, #334155);
      color: white;
    }
    .stat-item { text-align: center; }
    .stat-number { display: block; font-size: 2.5rem; font-weight: 800; background: linear-gradient(to right, #667eea, #764ba2); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .stat-label { color: #94a3b8; font-size: 14px; margin-top: 8px; display: block; }
    .footer { padding: 30px; text-align: center; color: #64748b; background: #f8fafc; }
    @media (max-width: 768px) {
      .hero { flex-direction: column; padding: 40px 20px; text-align: center; }
      .hero-content h1 { font-size: 2rem; }
      .hero-visual { display: none; }
      .hero-buttons { justify-content: center; }
      .features { padding: 40px 20px; }
      .stats { flex-wrap: wrap; gap: 30px; padding: 40px 20px; }
    }
  `]
})
export class LandingComponent {}
