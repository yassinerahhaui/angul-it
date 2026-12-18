import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

interface CaptchaState {
  gridPassed?: boolean;
  gridAttempts?: number;
  mathPassed?: boolean;
  mathAttempts?: number;
  textPassed?: boolean;
  textAttempts?: number;
  completed?: boolean;
  completedAt?: string;
}

interface StageSummary {
  name: string;
  icon: string;
  attempts: number;
  passed: boolean;
}

@Component({
  selector: 'app-result',
  imports: [RouterLink],
  templateUrl: './result.html',
  styleUrl: './result.scss',
})
export class Result implements OnInit {
  private readonly router = inject(Router);

  state = signal<CaptchaState>({});

  stages = computed<StageSummary[]>(() => {
    const s = this.state();
    return [
      {
        name: 'Visual Recognition (Grid)',
        icon: 'bi-grid-3x3-gap-fill',
        attempts: s.gridAttempts ?? 1,
        passed: Boolean(s.gridPassed),
      },
      {
        name: 'Logic & Math',
        icon: 'bi-calculator-fill',
        attempts: s.mathAttempts ?? 1,
        passed: Boolean(s.mathPassed),
      },
      {
        name: 'Text Verification',
        icon: 'bi-keyboard-fill',
        attempts: s.textAttempts ?? 1,
        passed: Boolean(s.textPassed),
      },
    ];
  });

  totalAttempts = computed<number>(() =>
    this.stages().reduce((sum, stage) => sum + stage.attempts, 0)
  );

  accuracy = computed<number>(() => {
    const total = this.totalAttempts();
    if (total === 0) return 0;
    return Math.round((this.stages().length / total) * 100);
  });

  completedDate = computed<string>(() => {
    const rawDate = this.state().completedAt;
    if (!rawDate) return '';
    return new Date(rawDate).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  });

  ngOnInit(): void {
    this.loadState();
  }

  private loadState(): void {
    try {
      const raw = localStorage.getItem('angul_it_state');
      if (raw) {
        this.state.set(JSON.parse(raw));
      }
    } catch {
      this.state.set({});
    }
  }

  restartChallenge(): void {
    try {
      localStorage.removeItem('angul_it_state');
    } catch {
      // Ignore storage errors in restricted environments
    }
    this.router.navigateByUrl('/captcha/grid');
  }
}
