# Angul-It — Project Task Roadmap

An interactive multi-stage CAPTCHA web application built with Angular, featuring custom validation logic, persistent state management, and protected routing.

---

## 1. Setup & Architecture
- [X] **Initialize Project & Git Repository**
  - Run `ng new angul-it` (using Standalone Components and Angular Routing).
  - Connect to the Zone01 repository: `https://learn.zone01oujda.ma/git/yrahhaou/angul-it`.
  - Install a styling framework (e.g., Tailwind CSS, Bootstrap, or Angular Material) and an icon library.
- [X] **Organize Modular Folder Structure**
  - `core/` — services, route guards, and TypeScript interfaces/models.
  - `features/` — main route components (`home`, `captcha`, `result`).
  - `shared/` — reusable UI components and individual CAPTCHA stage components.
- [ ] **Define Data Models (`models/captcha.model.ts`)**
  - Create `CaptchaStage` interface (`id`, `type`, `question`, `payload`, `expectedAnswer`, `userAnswer`, `isSolved`).
  - Create `CaptchaSession` interface (`stages`, `currentIndex`, `attempts`, `startTime`, `isCompleted`).

---

## 2. State Management & Guards
- [ ] **Build `CaptchaStateService` with Angular Signals**
  - Generate a randomized set of CAPTCHA stages for each new session.
  - Track the current stage index, user answers, failed attempts, and completion status.
- [ ] **Persist State in `localStorage`**
  - Automatically sync session updates to `localStorage` on every stage interaction.
  - Hydrate state on application load/refresh so users resume from their exact stage without losing progress.
- [ ] **Configure Routing & Access Control (`app.routes.ts`)**
  - Set up routes for `/home`, `/captcha`, and `/result` (with wildcard fallback to `/home`).
  - Implement a functional `resultGuard` (`CanActivateFn`) to block direct access to `/result` unless all stages are completed, redirecting incomplete sessions back to `/captcha`.

---

## 3. CAPTCHA Stages (100% Custom Logic)
- [ ] **Stage 1: Distorted Text Challenge (HTML5 Canvas)**
  - Generate random alphanumeric strings rendered onto an HTML5 `<canvas>` with noise lines, dots, and character rotation.
  - Add a **Regenerate** button to refresh the canvas challenge.
- [ ] **Stage 2: Image Grid Selection**
  - Build a 3x3 interactive grid using local assets or custom inline SVGs (e.g., *"Select all squares containing cats/vehicles"*).
  - Support multi-select toggling with clear visual active states.
- [ ] **Stage 3: Dynamic Math / Logic Challenge**
  - Programmatically generate arithmetic equations or number sequences (avoiding hardcoded questions).
  - Compute the expected answer dynamically in TypeScript.
- [ ] **Stage 4: Visual Pattern / Interactive Puzzle (Optional Variety)**
  - Implement an additional interactive stage (e.g., slider alignment or odd-one-out visual challenge) to diversify user testing.

---

## 4. Form Validation & Stage Navigation
- [ ] **Implement Reactive Forms Validation**
  - Bind each stage to a `FormControl` or `FormGroup` with custom validators comparing user input against the stage's expected answer.
  - Display clear, user-friendly error messages and helpful hints upon incorrect submissions.
- [ ] **Build Stage Navigation Controls (`Previous` / `Next`)**
  - Disable or block the **Next** button until the current stage passes validation.
  - Allow users to navigate back to **Previous** stages to review their completed answers.

---

## 5. UI/UX, Responsiveness & Accessibility
- [ ] **Design `HomeComponent`**
  - Present a clean introduction to **Angul-It** with a **Start Challenge** button (or **Resume Challenge** if an active session exists in `localStorage`).
- [ ] **Design `CaptchaComponent`**
  - Include a dynamic progress indicator (e.g., `Stage 2 of 4` + progress bar).
  - Ensure a responsive, mobile-first layout across desktop, tablet, and mobile screens.
- [ ] **Design `ResultComponent`**
  - Display a summary of completed challenges, total attempts, time taken, and accuracy score.
  - Add a **Restart Challenge** button that clears `localStorage` and initializes a fresh session.
- [ ] **Accessibility (A11y) Polish**
  - Add proper `aria-label` attributes, focus rings, and full keyboard navigation support (`Tab`, `Enter`, `Space`).

---

## 6. Bonus Features & Unit Testing
- [ ] **Session Randomization**
  - Shuffle stage order and randomize challenge parameters on every new session.
- [ ] **Angular Animations**
  - Add smooth slide/fade transitions when switching between CAPTCHA stages and shake animations on validation errors.
- [ ] **Comprehensive Unit Testing (Jasmine / Karma or Jest)**
  - Test `CaptchaStateService` (session creation, stage progression, `localStorage` persistence).
  - Test `resultGuard` (blocking unauthorized navigation to `/result`).
  - Test stage components and custom form validators.
