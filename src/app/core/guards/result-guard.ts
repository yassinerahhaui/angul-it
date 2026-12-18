import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CaptchaSession } from '@core/models/captcha.model';

export const STORAGE_KEY = 'angul_it_session';

export const resultGuard: CanActivateFn = () => {
  const router = inject(Router);
  const rawSession = localStorage.getItem(STORAGE_KEY);

  // 1. No session exists -> redirect to Home
  if (!rawSession) {
    return router.createUrlTree(['/home']);
  }

  try {
    const session = JSON.parse(rawSession) as CaptchaSession;

    // 2. All stages completed -> allow access to /result
    if (session?.isCompleted === true) {
      return true;
    }

    // 3. Session exists but is still in progress -> send back to current challenge
    return router.createUrlTree(['/captcha']);
  } catch {
    // 4. Corrupted JSON in localStorage -> clean up and redirect to Home
    localStorage.removeItem(STORAGE_KEY);
    return router.createUrlTree(['/home']);
  }
};
