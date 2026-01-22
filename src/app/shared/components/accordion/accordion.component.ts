import { NgFor } from '@angular/common';
import { Component, Input, signal } from '@angular/core';
import { expandCollapse } from '../../animations/expand-collapse';
import { FaqItem } from '../../../core/models/faq.model';

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [NgFor],
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
  animations: [expandCollapse],
})
export class AccordionComponent {
  @Input({ required: true }) items: FaqItem[] = [];

  private readonly openId = signal<string | null>(null);

  isOpen(itemId: string): boolean {
    return this.openId() === itemId;
  }

  toggle(itemId: string): void {
    this.openId.update((current) => (current === itemId ? null : itemId));
  }
}
