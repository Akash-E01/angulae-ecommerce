import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { StorageUtil } from '../utils/storage';

/**
 * Route guard to protect authenticated routes
 */
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = StorageUtil.getToken();

  if (token) {
    return true;
  }

  // Redirect to login with return URL
  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};
