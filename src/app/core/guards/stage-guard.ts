import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

const STORAGE_KEY = 'angul_it_state';

export const stageGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const targetStage = route.routeConfig?.path;

  let state: { gridPassed?: boolean; mathPassed?: boolean } = {};

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state = JSON.parse(raw);
    }
  } catch {
    return router.createUrlTree(['/captcha/grid']);
  }

  // Block /captcha/math unless grid is passed
  if (targetStage === 'math') {
    return state.gridPassed === true
      ? true
      : router.createUrlTree(['/captcha/grid']);
  }

  // Block /captcha/text unless both grid and math are passed
  if (targetStage === 'text') {
    if (state.gridPassed !== true) {
      return router.createUrlTree(['/captcha/grid']);
    }
    if (state.mathPassed !== true) {
      return router.createUrlTree(['/captcha/math']);
    }
    return true;
  }

  return true;
};
