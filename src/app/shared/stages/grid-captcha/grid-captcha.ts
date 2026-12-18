import { Component, OnInit, inject, output, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-grid-captcha',
  imports: [RouterLink],
  templateUrl: './grid-captcha.html',
  styleUrl: './grid-captcha.scss',
})
export class GridCaptcha implements OnInit {
  private readonly router = inject(Router);

  // Optional output if used inside a parent wrapper component
  completed = output<boolean>();

  images = signal<string[]>([]);
  captchaImages = signal<string[]>([]);
  selectedImages = signal<string[]>([]);
  size = signal<number>(16); // 4x4 grid

  // Correct traffic light images
  trafficLights = signal<string[]>([12, 13, 14, 15, 16, 17].map((i) => `${i}.jpg`));

  // UI feedback states
  errorMessage = signal<string | null>(null);
  isVerified = signal<boolean>(false);
  attempts = signal<number>(0);

  ngOnInit(): void {
    this.images.set(this.generateImages());

    // Restore saved state if already passed
    try {
      const raw = localStorage.getItem('angul_it_state');
      const state = raw ? JSON.parse(raw) : null;

      if (state?.gridPassed && state.gridData) {
        this.captchaImages.set(state.gridData.captchaImages);
        this.selectedImages.set(state.gridData.selectedImages);
        this.attempts.set(state.gridAttempts ?? 1);
        this.isVerified.set(true);
        return;
      }
    } catch {
      // Fallback to new captcha
    }

    this.generateCaptcha();
  }

  generateCaptcha(): void {
    this.selectedImages.set([]);
    this.errorMessage.set(null);
    this.isVerified.set(false);

    const shuffledImages = [...this.images()];
    // Fisher-Yates shuffle for unbiased randomization
    for (let i = shuffledImages.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledImages[i], shuffledImages[j]] = [shuffledImages[j], shuffledImages[i]];
    }
    this.captchaImages.set(shuffledImages.slice(0, this.size()));
  }

  generateImages(): string[] {
    const list: string[] = [];
    for (let i = 1; i <= 17; i++) {
      list.push(`${i}.jpg`);
    }
    return list;
  }

  toggleSelect(image: string): void {
    if (this.isVerified()) return;

    this.errorMessage.set(null);
    this.selectedImages.update((current) =>
      current.includes(image)
        ? current.filter((img) => img !== image)
        : [...current, image]
    );
  }

  isSelected(image: string): boolean {
    return this.selectedImages().includes(image);
  }

  verify(): boolean {
    const selected = this.selectedImages();
    const trafficLights = this.trafficLights();

    if (selected.length === 0) {
      this.errorMessage.set('Please select at least one image with traffic lights.');
      return false;
    }

    // All traffic light images currently displayed in the 4x4 grid
    const expectedInGrid = this.captchaImages().filter((img) =>
      trafficLights.includes(img)
    );

    const isExactMatch =
      selected.length === expectedInGrid.length &&
      selected.every((img) => expectedInGrid.includes(img));

    this.attempts.update((n) => n + 1);

    if (!isExactMatch) {
      this.errorMessage.set('Incorrect selection. Please try again or reload the grid.');
      return false;
    }

    // Success: save progress and proceed
    this.errorMessage.set(null);
    this.isVerified.set(true);
    this.saveProgress();
    this.completed.emit(true);

    setTimeout(() => {
      this.router.navigateByUrl('/captcha/math');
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
        gridPassed: true,
        gridAttempts: this.attempts(),
        gridData: {
          captchaImages: this.captchaImages(),
          selectedImages: this.selectedImages(),
        },
        currentStage: state.currentStage || 'math',
        completed: state.completed ?? false,
      })
    );
  } catch {
    // Ignore storage errors
  }
}
}
