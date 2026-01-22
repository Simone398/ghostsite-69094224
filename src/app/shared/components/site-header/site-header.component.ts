import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, HostListener, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SITE_INFO } from '../../../core/data/site-info';
import { slideInOut } from '../../animations/slide-in-out';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, RouterLink, RouterLinkActive],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
  animations: [slideInOut],
})
export class SiteHeaderComponent {
  protected readonly siteInfo = SITE_INFO;
  protected readonly isMenuOpen = signal(false);
  protected readonly isSticky = signal(false);

  protected readonly navItems: NavItem[] = [
    { label: 'Home', path: '/' },
    { label: 'Avvocato / Studio', path: '/avvocato-studio' },
    { label: 'Aree di intervento', path: '/aree-di-intervento' },
    { label: 'Come lavoro', path: '/come-lavoro' },
    { label: 'Domande frequenti', path: '/faq' },
    { label: 'Contatti', path: '/contatti' },
  ];

  constructor(private readonly router: Router) {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.isMenuOpen.set(false));
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isSticky.set(window.scrollY > 12);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }
}
