export interface AnimationCommand {
  targetId: string;
  type: 'scale' | 'fade' | 'move' | 'shake' | 'none';
  duration: number;
  from: number;
  to: number;
}

export class AnimationSystem {
  private activeAnimations: AnimationCommand[] = [];
  private rafId: number | null = null;
  private listeners: Array<(cmd: AnimationCommand, progress: number) => void> = [];

  onFrame(callback: (cmd: AnimationCommand, progress: number) => void): void {
    this.listeners.push(callback);
  }

  play(command: AnimationCommand): Promise<void> {
    return new Promise(resolve => {
      const cmd = { ...command };
      this.activeAnimations.push(cmd);

      const startTime = performance.now();

      const tick = () => {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(elapsed / cmd.duration, 1);
        const eased = this.easeInOutQuad(progress);

        this.listeners.forEach(fn => fn(cmd, eased));

        if (progress < 1) {
          this.rafId = requestAnimationFrame(tick);
        } else {
          this.activeAnimations = this.activeAnimations.filter(a => a !== cmd);
          resolve();
        }
      };

      this.rafId = requestAnimationFrame(tick);
    });
  }

  playSequence(commands: AnimationCommand[]): Promise<void> {
    return commands.reduce((chain, cmd) => chain.then(() => this.play(cmd)), Promise.resolve());
  }

  stopAll(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.activeAnimations = [];
  }

  private easeInOutQuad(t: number): number {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  destroy(): void {
    this.stopAll();
    this.listeners = [];
  }
}