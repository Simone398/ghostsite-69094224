import { NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';
import { fadeIn } from '../../animations/fade';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [NgIf],
  templateUrl: './cookie-banner.component.html',
  styleUrl: './cookie-banner.component.scss',
  animations: [fadeIn],
})
export class CookieBannerComponent {
  private readonly storageKey = 'cookie-banner-dismissed';
  protected readonly isVisible = signal(true);

  constructor() {
    const dismissed = localStorage.getItem(this.storageKey);
    if (dismissed === 'true') {
      this.isVisible.set(false);
    }
  }

  dismiss(): void {
    localStorage.setItem(this.storageKey, 'true');
    this.isVisible.set(false);
  }
}
