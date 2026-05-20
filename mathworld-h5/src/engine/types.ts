export interface LevelConfig {
  id: string;
  title: string;
  grade: number;
  semester: number;
  unit: number;
  subject: string;
  scene: string;
  objects: RenderObjectConfig[];
  steps: StepConfig[];
  interactions: InteractionConfig[];
  animations: AnimationConfig[];
  feedback: FeedbackConfig;
}

export interface RenderObjectConfig {
  id: string;
  type: 'rect' | 'circle' | 'text' | 'image' | 'polygon';
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  props: Record<string, unknown>;
}

export interface StepConfig {
  id: string;
  instruction: string;
  hint: string;
  validation: ValidationRule;
}

export interface InteractionConfig {
  type: 'drag' | 'tap' | 'draw_line' | 'rotate' | 'fill_blank';
  targetId: string;
  params: Record<string, unknown>;
}

export interface AnimationConfig {
  trigger: 'on_correct' | 'on_wrong' | 'on_step_complete' | 'on_level_start';
  type: 'scale' | 'fade' | 'move' | 'shake' | 'lottie';
  targetId: string;
  duration: number;
  params: Record<string, unknown>;
}

export interface FeedbackConfig {
  correct: string;
  wrong: string;
  hint: string;
  celebration: string;
}

export interface ValidationRule {
  type: 'equals' | 'range' | 'expression' | 'position' | 'collision';
  expected: unknown;
}

export interface TouchEvent {
  type: 'down' | 'move' | 'up';
  x: number;
  y: number;
  timestamp: number;
}

export interface TouchResponse {
  handled: boolean;
  action?: 'drag_start' | 'drag_move' | 'drag_end' | 'tap' | 'none';
  targetId?: string;
  currentPosition?: { x: number; y: number };
}

export interface RenderCommand {
  type: 'rect' | 'circle' | 'text' | 'image' | 'polygon' | 'clear';
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  fill?: string;
  stroke?: string;
  text?: string;
  fontSize?: number;
  props: Record<string, unknown>;
}

export interface OperationLog {
  timestamp: number;
  action: string;
  targetId: string;
  from?: { x: number; y: number };
  to?: { x: number; y: number };
  duration?: number;
}

export interface LevelResult {
  completed: boolean;
  score: number;
  stars: number;
  timeSpent: number;
  operations: OperationLog[];
  thinkingDimensions: ThinkingDimensions;
}

export interface ThinkingDimensions {
  numberSense: number;
  spatialThinking: number;
  logicalReasoning: number;
  calculation: number;
  application: number;
  creativity: number;
}

export type EngineState =
  | 'idle'
  | 'loading'
  | 'intro'
  | 'playing'
  | 'feedback'
  | 'complete'
  | 'error';