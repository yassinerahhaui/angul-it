import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const STORAGE_KEY = 'angul_it_state';

interface CaptchaState {
  gridPassed?: boolean;
  mathPassed?: boolean;
  textPassed?: boolean;
  completed?: boolean;
}

export const resultGuard: CanActivateFn = () => {
  const router = inject(Router);
  const rawState = localStorage.getItem(STORAGE_KEY);

  // 1. No state -> start from stage 1
  if (!rawState) {
    return router.createUrlTree(['/captcha/grid']);
  }

  try {
    const state = JSON.parse(rawState) as CaptchaState;

    // 2. Strictly verify all 3 stages + completed flag
    if (
      state.gridPassed === true &&
      state.mathPassed === true &&
      state.textPassed === true &&
      state.completed === true
    ) {
      return true;
    }

    // 3. Redirect to the first unfinished stage
    if (state.gridPassed !== true) {
      return router.createUrlTree(['/captcha/grid']);
    }
    if (state.mathPassed !== true) {
      return router.createUrlTree(['/captcha/math']);
    }
    return router.createUrlTree(['/captcha/text']);
  } catch {
    // 4. Corrupted JSON -> reset and start over
    localStorage.removeItem(STORAGE_KEY);
    return router.createUrlTree(['/captcha/grid']);
  }
};
