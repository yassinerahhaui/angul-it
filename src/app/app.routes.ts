import { Routes } from '@angular/router';
import { resultGuard } from '@core/guards/result-guard';
import { stageGuard } from '@core/guards/stage-guard';
import { Home } from '@features/home/home';
import { Captcha } from '@features/captcha/captcha';
import { Result } from '@features/result/result';
import { GridCaptcha } from '@shared/stages/grid-captcha/grid-captcha';
import { MathCaptcha } from '@shared/stages/math-captcha/math-captcha';
import { TextCaptcha } from '@shared/stages/text-captcha/text-captcha';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Angul-It | Home',
  },
  {
    path: 'captcha',
    component: Captcha,
    children: [
      {
        path: '',
        redirectTo: 'grid',
        pathMatch: 'full',
      },
      {
        path: 'grid',
        component: GridCaptcha,
        title: 'Angul-It | Visual Challenge',
      },
      {
        path: 'math',
        canActivate: [stageGuard],
        component: MathCaptcha,
        title: 'Angul-It | Math Challenge',
      },
      {
        path: 'text',
        canActivate: [stageGuard],
        component: TextCaptcha,
        title: 'Angul-It | Text Challenge',
      },
    ],
  },
  {
    path: 'result',
    canActivate: [resultGuard],
    component: Result,
    title: 'Angul-It | Results',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
