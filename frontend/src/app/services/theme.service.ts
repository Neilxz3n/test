import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private darkMode = new BehaviorSubject<boolean>(false);
  darkMode$ = this.darkMode.asObservable();

  constructor() {
    const stored = localStorage.getItem('darkMode');
    if (stored === 'true') {
      this.darkMode.next(true);
      document.body.classList.add('dark-mode');
    }
  }

  toggle(): void {
    const isDark = !this.darkMode.value;
    this.darkMode.next(isDark);
    localStorage.setItem('darkMode', String(isDark));
    if (isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  get isDark(): boolean {
    return this.darkMode.value;
  }
}
