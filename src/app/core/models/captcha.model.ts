// Suported captcha challenge types
export type StageType = 'text' | 'grid' | 'math';

// Payload for Stage 1: Distorted Canvas text
export interface TextStagePayload {
  code: string;
  length: number;
}

// Single item inside the 3x3 Grid challenge
export interface GridItem {
  id: string;
  label: string;
  icon: string;
  isTarget: boolean;
}

// Payload for Stage 2: Image/Icon grid selection
export interface GridStagePayload {
  items: GridItem[];
  targetLabel: string;
}

// payload for Stage 3: Math / Logic Challenge
export interface MathStagePayload {
  expression: string;
  hint: number;
}

// Union type for all stage payloads
export type StagePayload = TextStagePayload | GridStagePayload | MathStagePayload;

// Represents a single CAPTCHA stage in the session
export interface CaptchaStage<T extends StagePayload = StagePayload> {
  id: string;
  type: StageType;
  title: string;
  instructions: string;
  payload: T;
  expectedAnswer: string | string[] | number;
}

// Tracks user progress and attempts for a single stage
export interface StageResult {
  stageId: string;
  type: StageType;
  attempts: number;
  solved: boolean;
  userAnswer?: string | string[] | number;
}

// Complete session state persisted in localStorage
export interface CaptchaSession {
  sessionId: string;
  stages: CaptchaStage[];
  currentIndex: number;
  results: Record<string, StageResult>;
  isCompleted: boolean;
  startedAt: number;
  completedAt?: number;
}
