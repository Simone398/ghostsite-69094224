import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);

  scrollToTop(behavior: ScrollBehavior = 'smooth'): void {
    this.document.defaultView?.scrollTo({ top: 0, behavior });
  }

  scrollToAnchor(anchorId: string, behavior: ScrollBehavior = 'smooth'): void {
    const element = this.document.getElementById(anchorId);
    if (element) {
      element.scrollIntoView({ behavior, block: 'start' });
    }
  }
}
