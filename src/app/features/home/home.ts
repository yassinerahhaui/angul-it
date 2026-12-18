import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ChallengePreview {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html', // Switch to './home.component.html' if your CLI generated that
  styleUrl: './home.scss',
})
export class Home {
  // Preview cards matching the 4 StageType values in captcha.model.ts
  readonly challenges: ChallengePreview[] = [
    {
      title: 'Text Challenge',
      description: 'Read and enter distorted characters rendered on Canvas.',
      icon: 'bi-fonts',
    },
    {
      title: 'Image Grid',
      description: 'Select all matching icons from a 3x3 grid.',
      icon: 'bi-grid-3x3-gap',
    },
    {
      title: 'Math & Logic',
      description: 'Solve a dynamically generated calculation.',
      icon: 'bi-calculator',
    },
  ];

  // TODO: Replace with CaptchaStateService signal in Step 3
  readonly hasActiveSession = false;
}
