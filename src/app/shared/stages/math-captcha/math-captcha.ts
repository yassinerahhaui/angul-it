import { Component, OnInit, inject, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

type MathOperator = '+' | '-' | '×';

@Component({
  selector: 'app-math-captcha',
  imports: [ReactiveFormsModule],
  templateUrl: './math-captcha.html',
  styleUrl: './math-captcha.scss',
})
export class MathCaptcha implements OnInit {
  private readonly router = inject(Router);

  completed = output<boolean>();

  // Math problem state
  num1 = signal<number>(0);
  num2 = signal<number>(0);
  operator = signal<MathOperator>('+');
  expectedAnswer = signal<number>(0);

  // Reactive form control with validation
  answerControl = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/^-?\d+$/)],
  });

  // UI feedback states
  errorMessage = signal<string | null>(null);
  isVerified = signal<boolean>(false);
  attempts = signal<number>(0);

  ngOnInit(): void {
    this.generateCaptcha();
  }

  generateCaptcha(): void {
    this.answerControl.reset('');
    this.answerControl.enable();
    this.errorMessage.set(null);
    this.isVerified.set(false);

    const operators: MathOperator[] = ['+', '-', '×'];
    const op = operators[Math.floor(Math.random() * operators.length)];

    let a = 0;
    let b = 0;
    let result = 0;

    if (op === '+') {
      a = Math.floor(Math.random() * 20) + 5;
      b = Math.floor(Math.random() * 20) + 1;
      result = a + b;
    } else if (op === '-') {
      a = Math.floor(Math.random() * 25) + 10;
      b = Math.floor(Math.random() * (a - 1)) + 1; // Keep result positive
      result = a - b;
    } else {
      a = Math.floor(Math.random() * 9) + 2;
      b = Math.floor(Math.random() * 9) + 2;
      result = a * b;
    }

    this.num1.set(a);
    this.num2.set(b);
    this.operator.set(op);
    this.expectedAnswer.set(result);
  }

  verify(): boolean {
    if (this.isVerified()) return true;

    this.answerControl.markAsTouched();

    if (this.answerControl.invalid) {
      this.errorMessage.set(
        this.answerControl.hasError('required')
          ? 'Please enter your answer.'
          : 'Please enter a valid number.'
      );
      return false;
    }

    const userAnswer = Number(this.answerControl.value.trim());
    this.attempts.update((n) => n + 1);

    if (userAnswer !== this.expectedAnswer()) {
      this.errorMessage.set('Incorrect answer. Please try again or reload.');
      return false;
    }

    // Success: lock input, save progress, and proceed
    this.errorMessage.set(null);
    this.isVerified.set(true);
    this.answerControl.disable();
    this.saveProgress();
    this.completed.emit(true);

    setTimeout(() => {
      this.router.navigateByUrl('/captcha/text');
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
          mathPassed: true,
          mathAttempts: this.attempts(),
          currentStage: 'text',
          completed: false,
        })
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
  }
}
