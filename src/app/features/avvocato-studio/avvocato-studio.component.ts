import { Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { SITE_INFO } from '../../core/data/site-info';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-avvocato-studio',
  standalone: true,
  imports: [SectionHeaderComponent, RouterLink],
  templateUrl: './avvocato-studio.component.html',
  styleUrl: './avvocato-studio.component.scss',
})
export class AvvocatoStudioComponent {
  protected readonly siteInfo = SITE_INFO;
}
