import { animate, style, transition, trigger } from '@angular/animations';
import { ANIMATION_TIMINGS } from './animation.constants';

export const fadeIn = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate(ANIMATION_TIMINGS.medium, style({ opacity: 1 })),
  ]),
]);
