import { animate, group, query, style, transition, trigger } from '@angular/animations';
import { ANIMATION_TIMINGS } from './animation.constants';

export const routeAnimations = trigger('routeAnimations', [
  transition('* <=> *', [
    query(':enter, :leave', style({ position: 'absolute', width: '100%' }), {
      optional: true,
    }),
    group([
      query(
        ':leave',
        [animate(ANIMATION_TIMINGS.fast, style({ opacity: 0, transform: 'translateY(-8px)' }))],
        { optional: true },
      ),
      query(
        ':enter',
        [
          style({ opacity: 0, transform: 'translateY(8px)' }),
          animate(ANIMATION_TIMINGS.medium, style({ opacity: 1, transform: 'translateY(0)' })),
        ],
        { optional: true },
      ),
    ]),
  ]),
]);
