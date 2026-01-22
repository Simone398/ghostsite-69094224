import { TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { AccordionComponent } from './accordion.component';
import { FaqItem } from '../../../core/models/faq.model';

describe('AccordionComponent', () => {
  const items: FaqItem[] = [{ id: 'one', question: 'Domanda 1', answer: 'Risposta 1' }];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccordionComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();
  });

  it('should expand item on click', () => {
    const fixture = TestBed.createComponent(AccordionComponent);
    fixture.componentInstance.items = items;
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.accordion__trigger') as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });
});
