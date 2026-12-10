import { trigger, transition, style, query, animate } from '@angular/animations';

export const routeFadeAnimation = trigger('routeAnimations', [
  transition('* <=> *', [
    // Set entering and leaving views to stack smoothly
    query(':enter, :leave', [
      style({
        position: 'absolute',
        left: 0,
        width: '100%',
        opacity: 0,
        transform: 'translateY(10px)'
      })
    ], { optional: true }),

    // Animate the new page fading and sliding in
    query(':enter', [
      animate('300ms ease-out', style({
        opacity: 1,
        transform: 'translateY(0)'
      }))
    ], { optional: true })
  ])
]);
