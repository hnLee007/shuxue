import type { EngineState } from './types';

type StateTransition = {
  from: EngineState;
  to: EngineState;
  action: string;
};

export class StateMachine {
  current: EngineState = 'idle';

  private states: EngineState[] = [
    'idle', 'loading', 'intro', 'playing', 'feedback', 'complete', 'error',
  ];

  private transitions: StateTransition[] = [
    { from: 'idle', to: 'loading', action: 'load_level' },
    { from: 'loading', to: 'intro', action: 'level_loaded' },
    { from: 'loading', to: 'error', action: 'load_failed' },
    { from: 'intro', to: 'playing', action: 'start' },
    { from: 'intro', to: 'error', action: 'init_failed' },
    { from: 'playing', to: 'feedback', action: 'answer_submitted' },
    { from: 'feedback', to: 'playing', action: 'next_step' },
    { from: 'feedback', to: 'complete', action: 'all_steps_done' },
    { from: 'complete', to: 'idle', action: 'exit' },
    { from: 'error', to: 'idle', action: 'retry' },
  ];

  private listeners: Array<(from: EngineState, to: EngineState, action: string) => void> = [];

  canTransition(action: string): boolean {
    return this.transitions.some(t => t.from === this.current && t.action === action);
  }

  transition(action: string): EngineState {
    const match = this.transitions.find(t => t.from === this.current && t.action === action);
    if (!match) {
      throw new Error(`Invalid transition: ${this.current} -> ${action}`);
    }
    const from = this.current;
    this.current = match.to;
    this.listeners.forEach(fn => fn(from, match.to, action));
    return this.current;
  }

  onTransition(callback: (from: EngineState, to: EngineState, action: string) => void): void {
    this.listeners.push(callback);
  }

  reset(): void {
    this.current = 'idle';
  }
}