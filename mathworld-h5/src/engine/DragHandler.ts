import type { TouchEvent, TouchResponse, RenderObjectConfig } from './types';

export class DragHandler {
  private dragTargetId: string | null = null;
  private dragOffset = { x: 0, y: 0 };
  private snapThreshold = 20;

  handleEvent(event: TouchEvent, objects: RenderObjectConfig[]): TouchResponse {
    switch (event.type) {
      case 'down': {
        const target = this.hitTest(event.x, event.y, objects);
        if (target) {
          this.dragTargetId = target.id;
          this.dragOffset = { x: event.x - target.x, y: event.y - target.y };
          return { handled: true, action: 'drag_start', targetId: target.id };
        }
        return { handled: false };
      }
      case 'move': {
        if (this.dragTargetId) {
          const x = event.x - this.dragOffset.x;
          const y = event.y - this.dragOffset.y;
          return { handled: true, action: 'drag_move', targetId: this.dragTargetId, currentPosition: { x, y } };
        }
        return { handled: false };
      }
      case 'up': {
        if (this.dragTargetId) {
          const targetId = this.dragTargetId;
          this.dragTargetId = null;
          return { handled: true, action: 'drag_end', targetId };
        }
        return { handled: true, action: 'tap' };
      }
    }
  }

  private hitTest(x: number, y: number, objects: RenderObjectConfig[]): RenderObjectConfig | null {
    const sorted = [...objects].sort((a, b) => b.zIndex - a.zIndex);
    for (const obj of sorted) {
      const halfW = obj.width / 2;
      const halfH = obj.height / 2;
      if (x >= obj.x - halfW && x <= obj.x + halfW && y >= obj.y - halfH && y <= obj.y + halfH) {
        return obj;
      }
    }
    return null;
  }

  reset(): void {
    this.dragTargetId = null;
  }

  getSnapThreshold(): number {
    return this.snapThreshold;
  }
}