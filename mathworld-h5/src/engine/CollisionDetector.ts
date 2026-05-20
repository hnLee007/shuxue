interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Circle {
  cx: number;
  cy: number;
  r: number;
}

export class CollisionDetector {
  aabbCollision(a: Bounds, b: Bounds): boolean {
    const aHalfW = a.width / 2;
    const aHalfH = a.height / 2;
    const bHalfW = b.width / 2;
    const bHalfH = b.height / 2;

    return (
      Math.abs(a.x - b.x) < aHalfW + bHalfW &&
      Math.abs(a.y - b.y) < aHalfH + bHalfH
    );
  }

  circleCollision(a: Circle, b: Circle): boolean {
    const dx = a.cx - b.cx;
    const dy = a.cy - b.cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < a.r + b.r;
  }

  pointInBounds(px: number, py: number, bounds: Bounds): boolean {
    const halfW = bounds.width / 2;
    const halfH = bounds.height / 2;
    return (
      px >= bounds.x - halfW &&
      px <= bounds.x + halfW &&
      py >= bounds.y - halfH &&
      py <= bounds.y + halfH
    );
  }

  distance(a: { x: number; y: number }, b: { x: number; y: number }): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}