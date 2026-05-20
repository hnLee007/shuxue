import type { LevelConfig, LevelResult, TouchEvent } from './types';
import { ConfigParser } from './ConfigParser';
import { SceneGraph } from './SceneGraph';
import { DragHandler } from './DragHandler';
import { CollisionDetector } from './CollisionDetector';
import { ExpressionEvaluator } from './ExpressionEvaluator';
import { AnimationSystem } from './AnimationSystem';
import { StateMachine } from './StateMachine';
import { MindLogger } from './MindLogger';

export class MathEngine {
  readonly configParser = new ConfigParser();
  readonly sceneGraph = new SceneGraph();
  readonly dragHandler = new DragHandler();
  readonly collisionDetector = new CollisionDetector();
  readonly expressionEvaluator = new ExpressionEvaluator();
  readonly animationSystem = new AnimationSystem();
  readonly stateMachine = new StateMachine();
  readonly mindLogger = new MindLogger();

  private currentLevel: LevelConfig | null = null;

  async init(): Promise<void> {
    await this.configParser.init();
  }

  async loadLevel(levelId: string): Promise<LevelConfig> {
    this.stateMachine.transition('load_level');
    try {
      const response = await fetch(`/content/levels/${levelId}.json`);
      if (!response.ok) throw new Error(`Failed to load level: ${levelId}`);
      const json = await response.json();
      const config = this.configParser.parse(json);

      this.currentLevel = config;
      this.sceneGraph.load(config.objects);
      this.mindLogger.startLevel(levelId);
      this.stateMachine.transition('level_loaded');

      return config;
    } catch (e) {
      this.stateMachine.transition('load_failed');
      throw e;
    }
  }

  handleTouch(event: TouchEvent): void {
    if (!this.currentLevel) return;
    const response = this.dragHandler.handleEvent(event, this.currentLevel.objects);
    if (response.handled && response.targetId) {
      this.mindLogger.log(
        response.action || 'unknown',
        response.targetId,
        { from: { x: event.x, y: event.y } },
      );
    }
  }

  submitAnswer(answer: string): { correct: boolean; result: LevelResult | null } {
    if (!this.currentLevel) throw new Error('No level loaded');

    const step = this.currentLevel.steps[0];
    const { correct } = this.expressionEvaluator.compare(answer, step.validation.expected as string | number);

    this.stateMachine.transition('answer_submitted');

    if (correct) {
      const result = this.mindLogger.endLevel(100, 3);
      this.stateMachine.transition('all_steps_done');
      return { correct: true, result };
    }

    return { correct: false, result: null };
  }

  getCurrentLevel(): LevelConfig | null {
    return this.currentLevel;
  }

  destroy(): void {
    this.animationSystem.destroy();
    this.sceneGraph.clear();
    this.mindLogger.reset();
    this.dragHandler.reset();
    this.stateMachine.reset();
    this.currentLevel = null;
  }
}

export * from './types';
export { ConfigParser } from './ConfigParser';
export { SceneGraph } from './SceneGraph';
export { DragHandler } from './DragHandler';
export { CollisionDetector } from './CollisionDetector';
export { ExpressionEvaluator } from './ExpressionEvaluator';
export { AnimationSystem } from './AnimationSystem';
export { StateMachine } from './StateMachine';
export { MindLogger } from './MindLogger';