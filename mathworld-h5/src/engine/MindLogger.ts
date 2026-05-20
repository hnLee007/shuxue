import type { OperationLog, LevelResult } from './types';

export class MindLogger {
  private operations: OperationLog[] = [];
  private levelId = '';
  private startTime = 0;

  startLevel(levelId: string): void {
    this.levelId = levelId;
    this.startTime = performance.now();
    this.operations = [];
  }

  log(action: string, targetId: string, extra?: Partial<OperationLog>): void {
    this.operations.push({
      timestamp: performance.now() - this.startTime,
      action,
      targetId,
      ...extra,
    });
  }

  endLevel(score: number, stars: number): LevelResult {
    return {
      completed: true,
      score,
      stars,
      timeSpent: performance.now() - this.startTime,
      operations: [...this.operations],
      thinkingDimensions: this.calculateDimensions(),
    };
  }

  getOperations(): OperationLog[] {
    return [...this.operations];
  }

  reset(): void {
    this.operations = [];
    this.levelId = '';
    this.startTime = 0;
  }

  private calculateDimensions() {
    const dragCount = this.operations.filter(o => o.action.startsWith('drag')).length;
    const tapCount = this.operations.filter(o => o.action === 'tap').length;
    const totalOps = dragCount + tapCount || 1;

    return {
      numberSense: 0.5,
      spatialThinking: dragCount / totalOps,
      logicalReasoning: 0.5,
      calculation: 0.5,
      application: 0.5,
      creativity: 0.3,
    };
  }
}