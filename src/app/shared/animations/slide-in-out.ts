import { animate, state, style, transition, trigger } from '@angular/animations';
import { ANIMATION_TIMINGS } from './animation.constants';

export const slideInOut = trigger('slideInOut', [
  state(
    'closed',
    style({
      transform: 'translateX(100%)',
      opacity: 0,
      visibility: 'hidden',
    }),
  ),
  state(
    'open',
    style({
      transform: 'translateX(0%)',
      opacity: 1,
      visibility: 'visible',
    }),
  ),
  transition('closed <=> open', animate(ANIMATION_TIMINGS.medium)),
]);
