# 🛡️ Angul-It — Multi-Stage CAPTCHA Web App

**Angul-It** is a responsive, multi-stage interactive CAPTCHA verification web application built with **Angular v22** (Signals & Zoneless-ready) and **Bootstrap v6**. It challenges users across three distinct verification stages—Visual Recognition, Logic & Math, and Text Transcription—while automatically persisting session progress in `localStorage`.

---

## ✨ Features

- **3 Interactive Verification Stages:**
  1. **Visual Recognition (`GridCaptcha`):** A randomized 4×4 image grid using Fisher-Yates shuffling where users must identify all matching target images.
  2. **Logic & Math (`MathCaptcha`):** Randomized arithmetic puzzles (`+`, `-`, `×`) with Reactive Forms validation.
  3. **Text Verification (`TextCaptcha`):** A 6-character distorted alphanumeric code (excluding ambiguous characters like `0`, `O`, `1`, `I`, `l`) with case-insensitive verification.
- **Auto-Saved Progress:** Session state (`angul_it_state`) is saved to `localStorage` after each stage, allowing users to resume where they left off even after a page refresh.
- **Route Guard Protection:** A functional `CanActivateFn` guard (`resultGuard`) prevents direct access to `/result` until all three stages are completed, redirecting users back to their current unfinished stage.
- **Results Dashboard:** Displays completion summary, total attempts, accuracy percentage, completion timestamp, and a one-click **Restart Challenge** option.
- **Modern Angular & Bootstrap:** Built with standalone components, Angular Signals (`signal`, `computed`, `output`), `@for`/`@if` control flow, and Bootstrap v6 utilities (`fg-*`, `sm:`/`md:`/`lg:` breakpoints).

---

## 🛠️ Tech Stack

- **Framework:** Angular v22 (Standalone Components, Signals, Reactive Forms, Router)
- **Styling:** Bootstrap v6 & SCSS
- **Icons:** Bootstrap Icons
- **State Persistence:** Browser `localStorage`

---

## 📂 Project Structure

```text
src/
└── app/
    ├── core/
    │   └── guards/
    │       └── result-guard.ts          # Protects /result route until completed
    ├── features/
    │   ├── home/                        # Landing page with session resume detection
    │   ├── captcha/                     # Parent wrapper with <router-outlet />
    │   └── result/                      # Final summary, stats & restart action
    ├── shared/
    │   └── stages/
    │       ├── grid-captcha/            # Stage 1: 4x4 Image Grid challenge
    │       ├── math-captcha/            # Stage 2: Math equation challenge
    │       └── text-captcha/            # Stage 3: Distorted text code challenge
    └── app.routes.ts                    # Application route configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v20+ recommended)
- **Angular CLI** (`npm install -g @angular/cli`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/angul-it.git
   cd angul-it
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   ng serve
   ```

4. Open your browser and navigate to `http://localhost:4200/`.

---

## 🧭 Application Flow

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `Home` | Welcome screen; detects active sessions to show **Start** or **Resume Challenge**. |
| `/captcha/grid` | `GridCaptcha` | Stage 1: Select all traffic light images from a 4×4 grid. |
| `/captcha/math` | `MathCaptcha` | Stage 2: Solve the randomized arithmetic equation. |
| `/captcha/text` | `TextCaptcha` | Stage 3: Transcribe the 6-character distorted verification code. |
| `/result` | `Result` | Protected by `resultGuard`; displays attempts, accuracy, and restart option. |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).