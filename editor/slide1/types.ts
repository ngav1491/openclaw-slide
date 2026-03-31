export type Slide1BlockId =
  | 'eyebrow'
  | 'hero-title'
  | 'hero-description'
  | 'badge-ai-agent-orchestration'
  | 'badge-private-first'
  | 'badge-tool-driven-execution'
  | 'badge-persistent-memory'
  | 'metric-architecture'
  | 'metric-lifecycle'
  | 'metric-operations'
  | 'image-panel'
  | 'pillar-orchestration'
  | 'pillar-real-world-action'
  | 'pillar-enterprise-ready'
  | 'mini-channel-layer'
  | 'mini-memory-fabric'
  | 'mini-agent-runtime';

export type Slide1BlockKind = 'eyebrow' | 'title' | 'description' | 'badge' | 'metric' | 'image' | 'card';

export interface BlockBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BlockProps {
  fontSize?: number;
  gap?: number;
  padding?: number;
  subtitleFontSize?: number;
  labelFontSize?: number;
  descriptionFontSize?: number;
}

export interface BlockContent {
  text?: string;
  title?: string;
  subtitle?: string;
  metric?: string;
  label?: string;
  description?: string;
}

export interface Slide1Block {
  id: Slide1BlockId;
  kind: Slide1BlockKind;
  box: BlockBox;
  props: BlockProps;
  content?: BlockContent;
}

export interface Slide1Snapshot {
  version: 1;
  slideId: 'slide-1';
  canvas: {
    width: 1920;
    height: 1080;
  };
  order: Slide1BlockId[];
  blocks: Record<Slide1BlockId, Slide1Block>;
}
