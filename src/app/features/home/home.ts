import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

interface ChallengePreview {
  title: string;
  description: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html', // Switch to './home.component.html' if your CLI generated that
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private readonly router = inject(Router);

  hasActiveSession = signal<boolean>(false);
  resumeRoute = signal<string>('/captcha/grid');

  challenges = signal<ChallengePreview[]>([
    {
      title: 'Visual Recognition',
      description: 'Identify and select all matching images from a randomized 4×4 grid.',
      icon: 'bi-grid-3x3-gap-fill',
      route: '/captcha/grid',
    },
    {
      title: 'Logic & Math',
      description: 'Solve a quick randomized math or pattern puzzle to verify reasoning.',
      icon: 'bi-calculator-fill',
      route: '/captcha/math',
    },
    {
      title: 'Text Verification',
      description: 'Accurately transcribe the distorted verification code before continuing.',
      icon: 'bi-keyboard-fill',
      route: '/captcha/text',
    },
  ]);

  ngOnInit(): void {
    this.checkSavedSession();
  }

  private checkSavedSession(): void {
    try {
      const raw = localStorage.getItem('angul_it_state');
      if (!raw) return;

      const state = JSON.parse(raw);
      if (state && !state.completed && state.currentStage) {
        this.hasActiveSession.set(true);
        this.resumeRoute.set(`/captcha/${state.currentStage}`);
      }
    } catch {
      this.hasActiveSession.set(false);
      this.resumeRoute.set('/captcha/grid');
    }
  }

  startOrResume(): void {
    this.router.navigateByUrl(this.resumeRoute());
  }
}
