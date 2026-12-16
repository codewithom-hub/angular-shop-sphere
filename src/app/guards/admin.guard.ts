import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from '../shared-services/auth-services/auth-service.service';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthServiceService);
  const router = inject(Router);

  if(authService.isLoggedIn()){
    return true;
  }

  return router.createUrlTree(['']);
};
