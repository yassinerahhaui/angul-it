import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const STORAGE_KEY = 'angul_it_state';

export const resultGuard: CanActivateFn = () => {
  const router = inject(Router);
  const rawSession = localStorage.getItem(STORAGE_KEY);

  // 1. No session exists -> redirect to Home
  if (!rawSession) {
    return router.createUrlTree(['/']);
  }

  try {
    const state = JSON.parse(rawSession);

    // 2. All stages completed -> allow access to /result
    if (state?.completed === true) {
      return true;
    }

    // 3. Session exists but is still in progress -> send back to current challenge
    const currentStage = state?.currentStage || 'grid';
    return router.createUrlTree(['/captcha', currentStage]);
  } catch {
    // 4. Corrupted JSON in localStorage -> clean up and redirect to Home
    localStorage.removeItem(STORAGE_KEY);
    return router.createUrlTree(['/']);
  }
};
