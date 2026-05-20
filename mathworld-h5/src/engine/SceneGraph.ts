import type { RenderObjectConfig } from './types';

interface RenderNode {
  config: RenderObjectConfig;
  children: RenderNode[];
}

export class SceneGraph {
  private root: RenderNode | null = null;
  private nodeMap = new Map<string, RenderNode>();

  load(objects: RenderObjectConfig[]): void {
    this.nodeMap.clear();
    objects.sort((a, b) => a.zIndex - b.zIndex).forEach(obj => {
      this.nodeMap.set(obj.id, { config: obj, children: [] });
    });
    this.buildTree();
  }

  getNode(id: string): RenderNode | undefined {
    return this.nodeMap.get(id);
  }

  getAllNodes(): RenderNode[] {
    return Array.from(this.nodeMap.values());
  }

  updateNode(id: string, props: Partial<RenderObjectConfig>): void {
    const node = this.nodeMap.get(id);
    if (node) {
      Object.assign(node.config, props);
    }
  }

  getRenderOrder(): RenderNode[] {
    return Array.from(this.nodeMap.values()).sort((a, b) => a.config.zIndex - b.config.zIndex);
  }

  clear(): void {
    this.root = null;
    this.nodeMap.clear();
  }

  private buildTree(): void {
    this.root = null;
  }
}