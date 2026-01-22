import { animate, state, style, transition, trigger } from '@angular/animations';
import { ANIMATION_TIMINGS } from './animation.constants';

export const expandCollapse = trigger('expandCollapse', [
  state(
    'collapsed',
    style({
      height: '0px',
      opacity: 0,
      overflow: 'hidden',
    }),
  ),
  state(
    'expanded',
    style({
      height: '*',
      opacity: 1,
      overflow: 'hidden',
    }),
  ),
  transition('collapsed <=> expanded', animate(ANIMATION_TIMINGS.medium)),
]);
