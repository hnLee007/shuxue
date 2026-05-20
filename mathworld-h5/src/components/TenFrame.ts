/**
 * 十格阵交互组件
 *
 * 用于帮助小学生理解 10 以内数的组成与分解
 * 两个 2×5 的格子阵列，拖拽圆点填充
 */
export class TenFrame {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private cellCount = 10;
  private filledCount = 0;

  mount(canvas: HTMLCanvasElement): void {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.render();
  }

  setValue(count: number): void {
    this.filledCount = Math.max(0, Math.min(count, this.cellCount));
    this.render();
  }

  getValue(): number {
    return this.filledCount;
  }

  render(): void {
    if (!this.ctx || !this.canvas) return;
    const { ctx } = this;
    const { width, height } = this.canvas;

    ctx.clearRect(0, 0, width, height);

    const cellW = width / 5;
    const cellH = height / 2;
    const radius = Math.min(cellW, cellH) * 0.3;

    for (let i = 0; i < 10; i++) {
      const row = i < 5 ? 0 : 1;
      const col = i < 5 ? i : i - 5;
      const cx = col * cellW + cellW / 2;
      const cy = row * cellH + cellH / 2;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = '#4A90D9';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (i < this.filledCount) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius - 4, 0, Math.PI * 2);
        ctx.fillStyle = '#FF6B6B';
        ctx.fill();
      }
    }
  }

  destroy(): void {
    this.canvas = null;
    this.ctx = null;
  }
}