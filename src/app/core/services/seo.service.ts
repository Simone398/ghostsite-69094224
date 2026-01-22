import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { SITE_INFO } from '../data/site-info';
import { SeoData } from '../models/seo.model';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);

  init(): void {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        const snapshot = this.router.routerState.snapshot.root;
        const seo = this.findSeoData(snapshot);
        if (seo) {
          this.applySeo(seo);
        }
      });

    this.setStructuredData();
  }

  private findSeoData(snapshot: ActivatedRouteSnapshot): SeoData | null {
    let current: ActivatedRouteSnapshot | null = snapshot;
    let seoData: SeoData | null = null;

    while (current) {
      if (current.data && current.data['seo']) {
        seoData = current.data['seo'] as SeoData;
      }
      current = current.firstChild ?? null;
    }

    return seoData;
  }

  private applySeo(seo: SeoData): void {
    const canonicalUrl = seo.canonical ?? `${environment.baseUrl}${this.router.url}`;
    const imageUrl = seo.image ?? `${environment.baseUrl}${environment.defaultOgImage}`;

    this.titleService.setTitle(seo.title);
    this.metaService.updateTag({ name: 'description', content: seo.description });
    this.metaService.updateTag({ property: 'og:title', content: seo.title });
    this.metaService.updateTag({ property: 'og:description', content: seo.description });
    this.metaService.updateTag({ property: 'og:type', content: seo.type ?? 'website' });
    this.metaService.updateTag({ property: 'og:url', content: canonicalUrl });
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: seo.title });
    this.metaService.updateTag({ name: 'twitter:description', content: seo.description });
    this.metaService.updateTag({ name: 'twitter:image', content: imageUrl });

    this.setCanonicalLink(canonicalUrl);
  }

  private setCanonicalLink(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setStructuredData(): void {
    const existing = this.document.getElementById('structured-data');
    if (existing) {
      existing.remove();
    }

    const script = this.document.createElement('script');
    script.id = 'structured-data';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'LegalService',
        name: SITE_INFO.studioName,
        image: `${environment.baseUrl}${environment.defaultOgImage}`,
        url: environment.baseUrl,
        telephone: SITE_INFO.phoneLink.replace('tel:', ''),
        email: SITE_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_INFO.address,
          addressLocality: SITE_INFO.city,
          addressCountry: 'IT',
        },
        areaServed: 'IT',
        serviceType: 'Diritto di famiglia',
      },
      null,
      2,
    );
    this.document.head.appendChild(script);
  }
}
