import { Component, OnInit, inject, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

interface DistortedChar {
  char: string;
  rotate: number;
  offsetY: number;
}

@Component({
  selector: 'app-text-captcha',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './text-captcha.html',
  styleUrl: './text-captcha.scss',
})
export class TextCaptcha implements OnInit {
  private readonly router = inject(Router);

  completed = output<boolean>();

  // Ambiguous characters (0, O, 1, I, l) excluded for better UX
  private readonly charset = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  private readonly codeLength = 6;

  captchaCode = signal<string>('');
  distortedChars = signal<DistortedChar[]>([]);

  // Reactive form control with validation
  answerControl = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(this.codeLength)],
  });

  // UI feedback states
  errorMessage = signal<string | null>(null);
  isVerified = signal<boolean>(false);
  attempts = signal<number>(0);

  ngOnInit(): void {
    // Restore saved state if already passed
    try {
      const raw = localStorage.getItem('angul_it_state');
      const state = raw ? JSON.parse(raw) : null;

      if (state?.textPassed && state.textData) {
        this.captchaCode.set(state.textData.captchaCode);
        this.distortedChars.set(state.textData.distortedChars);
        this.answerControl.setValue(state.textData.captchaCode);
        this.answerControl.disable();
        this.attempts.set(state.textAttempts ?? 1);
        this.isVerified.set(true);
        return;
      }
    } catch {
      // Fallback to new captcha
    }

    this.generateCaptcha();
  }

  generateCaptcha(): void {
    this.answerControl.reset('');
    this.answerControl.enable();
    this.errorMessage.set(null);
    this.isVerified.set(false);

    let code = '';
    const chars: DistortedChar[] = [];

    for (let i = 0; i < this.codeLength; i++) {
      const char = this.charset[Math.floor(Math.random() * this.charset.length)];
      code += char;
      chars.push({
        char,
        rotate: Math.floor(Math.random() * 30) - 15, // -15deg to +15deg
        offsetY: Math.floor(Math.random() * 10) - 5, // -5px to +5px
      });
    }

    this.captchaCode.set(code);
    this.distortedChars.set(chars);
  }

  verify(): boolean {
    if (this.isVerified()) return true;

    this.answerControl.markAsTouched();

    if (this.answerControl.invalid) {
      this.errorMessage.set(
        this.answerControl.hasError('required')
          ? 'Please enter the verification code.'
          : `Code must be ${this.codeLength} characters long.`
      );
      return false;
    }

    const userInput = this.answerControl.value.trim().toUpperCase();
    this.attempts.update((n) => n + 1);

    if (userInput !== this.captchaCode()) {
      this.errorMessage.set('Code does not match. Please try again or reload.');
      return false;
    }

    // Success: lock input, mark session completed, and redirect to results
    this.errorMessage.set(null);
    this.isVerified.set(true);
    this.answerControl.disable();
    this.saveProgress();
    this.completed.emit(true);

    setTimeout(() => {
      this.router.navigateByUrl('/result');
    }, 700);

    return true;
  }

  private saveProgress(): void {
    try {
      const raw = localStorage.getItem('angul_it_state');
      const state = raw ? JSON.parse(raw) : {};
      localStorage.setItem(
        'angul_it_state',
        JSON.stringify({
          ...state,
          textPassed: true,
          textAttempts: this.attempts(),
          textData: {
            captchaCode: this.captchaCode(),
            distortedChars: this.distortedChars(),
          },
          currentStage: 'result',
          completed: true,
          completedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors
    }
  }
}
