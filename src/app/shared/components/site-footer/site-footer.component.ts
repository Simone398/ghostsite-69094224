import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_INFO } from '../../../core/data/site-info';

interface FooterLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
})
export class SiteFooterComponent {
  protected readonly siteInfo = SITE_INFO;
  protected readonly year = new Date().getFullYear();

  protected readonly links: FooterLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Avvocato / Studio', path: '/avvocato-studio' },
    { label: 'Aree di intervento', path: '/aree-di-intervento' },
    { label: 'Come lavoro', path: '/come-lavoro' },
    { label: 'Domande frequenti', path: '/faq' },
    { label: 'Contatti', path: '/contatti' },
  ];
}
