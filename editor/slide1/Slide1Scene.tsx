import { AccentBadge, ImagePanel } from '../../components/SlidePrimitives';
import { GlassCard } from '../../components/GlassCard';
import { MetricsCard } from '../../components/MetricsCard';
import type { Slide1Block, Slide1Snapshot } from './types';
import { slide1BadgeContent, slide1CardContent, slide1CardIcons, slide1MetricContent } from './slide1Content';

interface Slide1SceneProps {
  snapshot: Slide1Snapshot;
  selectedBlockId?: Slide1Block['id'];
  onBlockPointerDown?: (event: React.PointerEvent<HTMLDivElement>, block: Slide1Block) => void;
  renderSelection?: (block: Slide1Block) => React.ReactNode;
  interactive?: boolean;
}

export function renderSlide1BlockContent(block: Slide1Block) {
  if (block.id === 'eyebrow') {
    return (
      <span className="eyebrow-pill" style={{ fontSize: block.props.fontSize, paddingInline: block.props.padding, paddingBlock: 10 }}>
        {block.content?.text ?? 'Kiến trúc kỹ thuật'}
      </span>
    );
  }

  if (block.id === 'hero-title') {
    const titleLines = (block.content?.text ?? 'OpenClaw\nNền tảng điều phối AI Agent').split('\n');
    return (
      <div className="font-[var(--font-display)] font-extrabold leading-[0.98] tracking-[-0.06em] text-white" style={{ fontSize: block.props.fontSize }}>
        <span className="title-gradient">{titleLines[0] ?? ''}</span>
        {titleLines.slice(1).map((line, index) => (
          <div key={`${block.id}-line-${index + 1}`}>{line}</div>
        ))}
      </div>
    );
  }

  if (block.id === 'hero-description') {
    return (
      <p className="text-[var(--text-secondary)]" style={{ fontSize: block.props.fontSize, lineHeight: 1.75 }}>
        {block.content?.text ?? 'OpenClaw được thiết kế để biến AI từ một lớp hỏi đáp thành một hạ tầng vận hành số: có khả năng điều phối mô hình, gọi công cụ, duy trì bộ nhớ dài hạn và thực thi theo các nguyên tắc quản trị rõ ràng.'}
      </p>
    );
  }

  if (block.kind === 'badge') {
    const badge = slide1BadgeContent[block.id as keyof typeof slide1BadgeContent];
    return (
      <AccentBadge tone={badge.tone}>
        <span style={{ fontSize: block.props.fontSize }}>{block.content?.text ?? badge.text}</span>
      </AccentBadge>
    );
  }

  if (block.kind === 'metric') {
    const metric = slide1MetricContent[block.id as keyof typeof slide1MetricContent];
    return (
      <MetricsCard
        metric={block.content?.metric ?? metric.metric}
        label={block.content?.label ?? metric.label}
        description={block.content?.description ?? metric.description}
        accentColor={metric.accentColor}
        metricFontSize={block.props.fontSize}
        labelFontSize={block.props.labelFontSize}
        descriptionFontSize={block.props.descriptionFontSize}
        className="h-full"
      />
    );
  }

  if (block.kind === 'image') {
    return (
      <ImagePanel
        src="/images/title.png"
        alt="Minh họa tổng quan OpenClaw"
        caption="Từ trái sang phải: channel, runtime, memory, tool layer và các lớp kiểm soát vận hành tạo thành một hệ thống orchestration hoàn chỉnh."
        size="xl"
        fit="cover"
        className="h-full"
      />
    );
  }

  const card = slide1CardContent[block.id as keyof typeof slide1CardContent];
  const icon = slide1CardIcons[block.id as keyof typeof slide1CardIcons];
  return (
    <GlassCard
      title={block.content?.title ?? card.title}
      subtitle={block.content?.subtitle ?? card.subtitle}
      titleFontSize={block.props.fontSize}
      subtitleFontSize={block.props.subtitleFontSize}
      icon={icon}
      accent={card.accent}
      compact
      className="h-full"
    />
  );
}

export default function Slide1Scene({ snapshot, selectedBlockId, onBlockPointerDown, renderSelection, interactive = false }: Slide1SceneProps) {
  return (
    <>
      {snapshot.order.map((id) => {
        const block = snapshot.blocks[id];
        const isSelected = block.id === selectedBlockId;
        return (
          <div
            key={`${block.id}:${JSON.stringify(block.content ?? {})}`}
            className="absolute"
            style={{ left: block.box.x, top: block.box.y, width: block.box.width, height: block.box.height }}
          >
            <div
              className={`group relative h-full w-full rounded-[16px] ${interactive ? (isSelected ? 'ring-2 ring-[var(--accent-cyan)]' : 'ring-1 ring-white/10 hover:ring-white/30') : ''}`}
              onPointerDown={interactive && onBlockPointerDown ? (event) => onBlockPointerDown(event, block) : undefined}
            >
              <div className="h-full w-full overflow-hidden rounded-[16px]">
                {renderSlide1BlockContent(block)}
              </div>
              {renderSelection ? renderSelection(block) : null}
            </div>
          </div>
        );
      })}
    </>
  );
}
