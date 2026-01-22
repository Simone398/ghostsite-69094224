import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly prefersReducedMotion = signal(false);

  constructor() {
    if (typeof window !== 'undefined' && 'matchMedia' in window) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.prefersReducedMotion.set(mediaQuery.matches);
      const update = (event: MediaQueryListEvent) => {
        this.prefersReducedMotion.set(event.matches);
      };
      if ('addEventListener' in mediaQuery) {
        mediaQuery.addEventListener('change', update);
      } else {
        mediaQuery.addListener(update);
      }
    }
  }

  reduced(): boolean {
    return this.prefersReducedMotion();
  }
}
