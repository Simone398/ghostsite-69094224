import { NgIf } from '@angular/common';
import { Component, HostListener, signal } from '@angular/core';
import { fadeIn } from '../../animations/fade';
import { ScrollService } from '../../../core/services/scroll.service';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [NgIf],
  templateUrl: './back-to-top.component.html',
  styleUrl: './back-to-top.component.scss',
  animations: [fadeIn],
})
export class BackToTopComponent {
  protected readonly isVisible = signal(false);

  constructor(private readonly scrollService: ScrollService) {}

  @HostListener('window:scroll')
  onScroll(): void {
    const shouldShow = window.scrollY > 420;
    this.isVisible.set(shouldShow);
  }

  scrollToTop(): void {
    this.scrollService.scrollToTop();
  }
}
