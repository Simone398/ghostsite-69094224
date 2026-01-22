import { Component, HostBinding } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MotionService } from './core/services/motion.service';
import { SeoService } from './core/services/seo.service';
import { BackToTopComponent } from './shared/components/back-to-top/back-to-top.component';
import { CookieBannerComponent } from './shared/components/cookie-banner/cookie-banner.component';
import { SiteFooterComponent } from './shared/components/site-footer/site-footer.component';
import { SiteHeaderComponent } from './shared/components/site-header/site-header.component';
import { routeAnimations } from './shared/animations/route-animations';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SiteHeaderComponent,
    SiteFooterComponent,
    BackToTopComponent,
    CookieBannerComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  animations: [routeAnimations],
})
export class App {
  constructor(
    private readonly seoService: SeoService,
    private readonly motionService: MotionService,
  ) {
    this.seoService.init();
  }

  @HostBinding('@.disabled')
  get animationsDisabled(): boolean {
    return this.motionService.reduced();
  }

  prepareRoute(outlet: RouterOutlet): string | null {
    if (!outlet?.isActivated) {
      return null;
    }
    return (
      outlet.activatedRouteData?.['animation'] ?? outlet.activatedRoute?.routeConfig?.path ?? null
    );
  }
}
