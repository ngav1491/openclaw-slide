import { useMemo, useRef, useState } from 'react';
import { AlignCenter, AlignEndHorizontal, AlignHorizontalJustifyCenter, AlignStartHorizontal, Download, Grid3X3, RotateCcw } from 'lucide-react';
import { useSlideScale } from '../../lib/useSlideScale';
import { SlideShell } from '../../components/SlideShell';
import { exportSlide1Snapshot } from './exportSnapshot';
import { useSlide1EditorState } from './useSlide1EditorState';
import Slide1Scene from './Slide1Scene';
import type { Slide1Block, Slide1BlockId, Slide1Snapshot } from './types';

type ResizeHandle = 'nw' | 'ne' | 'sw' | 'se';

type DragState =
  | {
      mode: 'move';
      blockId: Slide1BlockId;
      startX: number;
      startY: number;
      original: Slide1Block['box'];
    }
  | {
      mode: 'resize';
      handle: ResizeHandle;
      blockId: Slide1BlockId;
      startX: number;
      startY: number;
      original: Slide1Block['box'];
    }
  | null;


function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

const GRID_SIZE = 12;
const SNAP_THRESHOLD = 4;

const blockGroups = {
  metrics: ['metric-architecture', 'metric-lifecycle', 'metric-operations'],
  pillars: ['pillar-orchestration', 'pillar-real-world-action', 'pillar-enterprise-ready'],
  miniCards: ['mini-channel-layer', 'mini-memory-fabric', 'mini-agent-runtime'],
} as const satisfies Record<string, Slide1BlockId[]>;

function getSelectedGroup(blockId: Slide1BlockId) {
  return Object.entries(blockGroups).find(([, ids]) => (ids as readonly Slide1BlockId[]).includes(blockId));
}

function snapToGrid(value: number) {
  return Math.round(value / GRID_SIZE) * GRID_SIZE;
}

function buildSnapGuides(snapshot: Slide1Snapshot, currentId: Slide1BlockId) {
  const xGuides = new Set<number>([0, snapshot.canvas.width / 2, snapshot.canvas.width]);
  const yGuides = new Set<number>([0, snapshot.canvas.height / 2, snapshot.canvas.height]);

  Object.values(snapshot.blocks).forEach((block) => {
    if (block.id === currentId) return;
    xGuides.add(block.box.x);
    xGuides.add(block.box.x + block.box.width / 2);
    xGuides.add(block.box.x + block.box.width);
    yGuides.add(block.box.y);
    yGuides.add(block.box.y + block.box.height / 2);
    yGuides.add(block.box.y + block.box.height);
  });

  return {
    x: [...xGuides],
    y: [...yGuides],
  };
}

function snapToGuides(value: number, guides: number[]) {
  let snapped = value;
  let bestDistance = SNAP_THRESHOLD + 1;
  for (const guide of guides) {
    const distance = Math.abs(guide - value);
    if (distance < bestDistance && distance <= SNAP_THRESHOLD) {
      snapped = guide;
      bestDistance = distance;
    }
  }
  return snapped;
}

function applyBoxSnapping(nextBox: Slide1Block['box'], snapshot: Slide1Snapshot, currentId: Slide1BlockId) {
  const guides = buildSnapGuides(snapshot, currentId);
  const snappedLeft = snapToGuides(snapToGrid(nextBox.x), guides.x);
  const snappedTop = snapToGuides(snapToGrid(nextBox.y), guides.y);
  const snappedRight = snapToGuides(snapToGrid(nextBox.x + nextBox.width), guides.x);
  const snappedBottom = snapToGuides(snapToGrid(nextBox.y + nextBox.height), guides.y);

  return {
    x: snappedLeft,
    y: snappedTop,
    width: Math.max(90, snappedRight - snappedLeft),
    height: Math.max(40, snappedBottom - snappedTop),
  };
}

function getHandlePosition(handle: ResizeHandle) {
  switch (handle) {
    case 'nw':
      return 'left-[-6px] top-[-6px] cursor-nwse-resize';
    case 'ne':
      return 'right-[-6px] top-[-6px] cursor-nesw-resize';
    case 'sw':
      return 'bottom-[-6px] left-[-6px] cursor-nesw-resize';
    case 'se':
      return 'bottom-[-6px] right-[-6px] cursor-nwse-resize';
  }
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number | undefined;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-white/72">
      <span>{label}</span>
      <input
        type="number"
        value={value ?? ''}
        onChange={(event) => onChange(Number(event.target.value))}
        className="rounded-lg border border-white/10 bg-white/6 px-3 py-2 text-sm text-white outline-none"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs text-white/72">
      <span>{label}</span>
      <textarea
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-[84px] rounded-lg border border-white/10 bg-white/6 px-3 py-2 text-sm text-white outline-none"
      />
    </label>
  );
}

export default function Slide1EditorPage() {
  const { scale } = useSlideScale();
  const {
    snapshot,
    setSnapshot,
    selectedBlockId,
    selectedBlock,
    setSelectedBlockId,
    updateBlockBox,
    updateBlockProps,
    resetSnapshot,
  } = useSlide1EditorState();
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [dragState, setDragState] = useState<DragState>(null);
  const [lastExport, setLastExport] = useState('');
  const [showGrid, setShowGrid] = useState(true);

  const updateManyBlocks = (ids: Slide1BlockId[], updater: (block: Slide1Block, index: number) => Slide1Block['box']) => {
    setSnapshot((current) => {
      const nextBlocks = { ...current.blocks };
      ids.forEach((id, index) => {
        nextBlocks[id] = {
          ...nextBlocks[id],
          box: updater(nextBlocks[id], index),
        };
      });
      return { ...current, blocks: nextBlocks };
    });
  };

  const updateBlockContent = (id: Slide1BlockId, patch: Record<string, string>) => {
    setSnapshot((current) => ({
      ...current,
      blocks: {
        ...current.blocks,
        [id]: {
          ...current.blocks[id],
          content: {
            ...(current.blocks[id].content ?? {}),
            ...patch,
          },
        },
      },
    }));
  };

  const alignGroup = (ids: Slide1BlockId[], mode: 'left' | 'center' | 'right' | 'distribute') => {
    const metricBlocks = ids.map((id) => snapshot.blocks[id]);
    if (mode === 'left') {
      const target = Math.min(...metricBlocks.map((block) => block.box.x));
      updateManyBlocks(ids, (block) => ({ ...block.box, x: target }));
      return;
    }
    if (mode === 'center') {
      const centers = metricBlocks.map((block) => block.box.x + block.box.width / 2);
      const targetCenter = centers.reduce((sum, value) => sum + value, 0) / centers.length;
      updateManyBlocks(ids, (block) => ({ ...block.box, x: targetCenter - block.box.width / 2 }));
      return;
    }
    if (mode === 'right') {
      const target = Math.max(...metricBlocks.map((block) => block.box.x + block.box.width));
      updateManyBlocks(ids, (block) => ({ ...block.box, x: target - block.box.width }));
      return;
    }
    const sorted = [...metricBlocks].sort((a, b) => a.box.x - b.box.x);
    const first = sorted[0];
    const last = sorted[sorted.length - 1];
    const totalWidth = sorted.reduce((sum, block) => sum + block.box.width, 0);
    const gap = (last.box.x + last.box.width - first.box.x - totalWidth) / (sorted.length - 1);
    let cursor = first.box.x;
    updateManyBlocks(sorted.map((block) => block.id), (block) => {
      const next = { ...block.box, x: cursor };
      cursor += block.box.width + gap;
      return next;
    });
  };

  const selectedTextFields = useMemo(() => {
    const content = selectedBlock.content ?? {};
    return Object.entries(content).filter(([, value]) => typeof value === 'string');
  }, [selectedBlock.content]);

  const selectedGroupEntry = useMemo(() => getSelectedGroup(selectedBlockId), [selectedBlockId]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState) return;
    const deltaX = (event.clientX - dragState.startX) / scale;
    const deltaY = (event.clientY - dragState.startY) / scale;
    const original = dragState.original;

    if (dragState.mode === 'move') {
      const nextBox = applyBoxSnapping({
        x: clamp(original.x + deltaX, 0, snapshot.canvas.width - original.width),
        y: clamp(original.y + deltaY, 0, snapshot.canvas.height - original.height),
        width: original.width,
        height: original.height,
      }, snapshot, dragState.blockId);
      updateBlockBox(dragState.blockId, {
        x: nextBox.x,
        y: nextBox.y,
      });
      return;
    }

    const minWidth = 90;
    const minHeight = 40;
    let nextX = original.x;
    let nextY = original.y;
    let nextWidth = original.width;
    let nextHeight = original.height;

    if (dragState.handle.includes('e')) {
      nextWidth = clamp(original.width + deltaX, minWidth, snapshot.canvas.width - original.x);
    }
    if (dragState.handle.includes('s')) {
      nextHeight = clamp(original.height + deltaY, minHeight, snapshot.canvas.height - original.y);
    }
    if (dragState.handle.includes('w')) {
      nextX = clamp(original.x + deltaX, 0, original.x + original.width - minWidth);
      nextWidth = clamp(original.width - deltaX, minWidth, snapshot.canvas.width - nextX);
    }
    if (dragState.handle.includes('n')) {
      nextY = clamp(original.y + deltaY, 0, original.y + original.height - minHeight);
      nextHeight = clamp(original.height - deltaY, minHeight, snapshot.canvas.height - nextY);
    }

    const snappedBox = applyBoxSnapping({ x: nextX, y: nextY, width: nextWidth, height: nextHeight }, snapshot, dragState.blockId);
    updateBlockBox(dragState.blockId, snappedBox);
  };

  const startMove = (event: React.PointerEvent<HTMLDivElement>, block: Slide1Block) => {
    event.preventDefault();
    setSelectedBlockId(block.id);
    setDragState({
      mode: 'move',
      blockId: block.id,
      startX: event.clientX,
      startY: event.clientY,
      original: block.box,
    });
  };

  const startResize = (event: React.PointerEvent<HTMLDivElement>, block: Slide1Block, handle: ResizeHandle) => {
    event.preventDefault();
    event.stopPropagation();
    setSelectedBlockId(block.id);
    setDragState({
      mode: 'resize',
      handle,
      blockId: block.id,
      startX: event.clientX,
      startY: event.clientY,
      original: block.box,
    });
  };

  const handleExport = () => {
    const payload = exportSlide1Snapshot(snapshot);
    setLastExport(payload);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="flex min-h-screen gap-6 px-4 py-4 lg:px-6">
        <div className="flex min-w-0 flex-1 items-center justify-center overflow-auto rounded-[var(--radius-2xl)] border border-white/10 bg-black/20 p-4">
          <div
            ref={canvasRef}
            className="relative"
            style={{ width: snapshot.canvas.width * scale, height: snapshot.canvas.height * scale }}
            onPointerMove={onPointerMove}
            onPointerUp={() => setDragState(null)}
            onPointerLeave={() => setDragState(null)}
          >
            <div
              className="absolute left-0 top-0"
              style={{ width: snapshot.canvas.width, height: snapshot.canvas.height, transform: `scale(${scale})`, transformOrigin: 'top left' }}
            >
              <SlideShell hasAccentBar={false} contentMode="full">
                {showGrid && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-55"
                    style={{
                      backgroundImage: `linear-gradient(rgba(255,219,122,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,219,122,0.16) 1px, transparent 1px)`,
                      backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
                    }}
                  />
                )}
                <Slide1Scene
                  snapshot={snapshot}
                  selectedBlockId={selectedBlockId}
                  interactive
                  onBlockPointerDown={startMove}
                  renderSelection={(block) => {
                    if (block.id !== selectedBlockId) return null;
                    return (
                      <>
                        {(['nw', 'ne', 'sw', 'se'] as const).map((handle) => (
                          <div
                            key={handle}
                            className={`absolute h-3 w-3 rounded-full border border-white bg-[var(--accent-cyan)] ${getHandlePosition(handle)}`}
                            onPointerDown={(event) => startResize(event, block, handle)}
                          />
                        ))}
                      </>
                    );
                  }}
                />
              </SlideShell>
            </div>
          </div>
        </div>

        <aside className="w-[340px] shrink-0 rounded-[var(--radius-2xl)] border border-white/10 bg-[rgba(8,11,22,0.82)] p-5 backdrop-blur-md">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent-cyan)]">Slide 1 editor</p>
              <h2 className="mt-2 text-xl font-bold text-white">Block inspector</h2>
            </div>
            <button
              type="button"
              onClick={resetSnapshot}
              className="rounded-lg border border-white/10 bg-white/6 p-2 text-white/70 hover:bg-white/10"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          <div className="mt-5 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4 text-sm text-white/80">
            <div className="font-medium text-white">Selected block</div>
            <div className="mt-2 break-all text-[var(--accent-cyan)]">{selectedBlock.id}</div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Field label="x" value={selectedBlock.box.x} onChange={(value) => updateBlockBox(selectedBlock.id, { x: value })} />
            <Field label="y" value={selectedBlock.box.y} onChange={(value) => updateBlockBox(selectedBlock.id, { y: value })} />
            <Field label="width" value={selectedBlock.box.width} onChange={(value) => updateBlockBox(selectedBlock.id, { width: Math.max(90, value) })} />
            <Field label="height" value={selectedBlock.box.height} onChange={(value) => updateBlockBox(selectedBlock.id, { height: Math.max(40, value) })} />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {selectedBlock.props.fontSize !== undefined && (
              <Field label="font size" value={selectedBlock.props.fontSize} onChange={(value) => updateBlockProps(selectedBlock.id, { fontSize: value })} />
            )}
            {selectedBlock.props.subtitleFontSize !== undefined && (
              <Field label="subtitle size" value={selectedBlock.props.subtitleFontSize} onChange={(value) => updateBlockProps(selectedBlock.id, { subtitleFontSize: value })} />
            )}
            {selectedBlock.props.labelFontSize !== undefined && (
              <Field label="label size" value={selectedBlock.props.labelFontSize} onChange={(value) => updateBlockProps(selectedBlock.id, { labelFontSize: value })} />
            )}
            {selectedBlock.props.descriptionFontSize !== undefined && (
              <Field label="desc size" value={selectedBlock.props.descriptionFontSize} onChange={(value) => updateBlockProps(selectedBlock.id, { descriptionFontSize: value })} />
            )}
            {selectedBlock.props.padding !== undefined && (
              <Field label="padding" value={selectedBlock.props.padding} onChange={(value) => updateBlockProps(selectedBlock.id, { padding: value })} />
            )}
            {selectedBlock.props.gap !== undefined && (
              <Field label="gap" value={selectedBlock.props.gap} onChange={(value) => updateBlockProps(selectedBlock.id, { gap: value })} />
            )}
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={() => setShowGrid((value) => !value)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm ${showGrid ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/12 text-[var(--accent-cyan)]' : 'border-white/10 text-white/70 hover:bg-white/6'}`}
            >
              <Grid3X3 size={16} />
              Grid
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-cyan)] px-4 py-2 text-sm font-semibold text-[var(--bg-primary)]"
            >
              <Download size={16} />
              Export JSON
            </button>
            <a href="#/" className="inline-flex items-center rounded-lg border border-white/10 px-4 py-2 text-sm text-white/70 hover:bg-white/6">
              Back to deck
            </a>
          </div>

          <div className="mt-5 text-xs text-white/52">
            Drag inside a selected block to move it. Drag the cyan corners to resize it.
          </div>

          {selectedTextFields.length > 0 && (
            <div className="mt-5 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4">
              <div className="mb-3 text-xs uppercase tracking-[0.16em] text-white/50">Text edit</div>
              <div className="space-y-3">
                {selectedTextFields.map(([key, value]) => (
                  <TextAreaField key={key} label={key} value={value} onChange={(nextValue) => updateBlockContent(selectedBlock.id, { [key]: nextValue })} />
                ))}
              </div>
            </div>
          )}

          {selectedGroupEntry && (
            <div className="mt-5 rounded-[var(--radius-lg)] border border-white/10 bg-white/5 p-4">
              <div className="mb-3 text-xs uppercase tracking-[0.16em] text-white/50">Group align</div>
              <div className="mb-2 text-xs text-white/60">{selectedGroupEntry[0]} (based on selected block)</div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => alignGroup(selectedGroupEntry[1] as Slide1BlockId[], 'left')} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-white/72 hover:bg-white/6"><AlignStartHorizontal size={16} /> Left</button>
                <button type="button" onClick={() => alignGroup(selectedGroupEntry[1] as Slide1BlockId[], 'center')} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-white/72 hover:bg-white/6"><AlignCenter size={16} /> Center</button>
                <button type="button" onClick={() => alignGroup(selectedGroupEntry[1] as Slide1BlockId[], 'right')} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-white/72 hover:bg-white/6"><AlignEndHorizontal size={16} /> Right</button>
                <button type="button" onClick={() => alignGroup(selectedGroupEntry[1] as Slide1BlockId[], 'distribute')} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-white/72 hover:bg-white/6"><AlignHorizontalJustifyCenter size={16} /> Distribute</button>
              </div>
            </div>
          )}

          <textarea
            readOnly
            value={lastExport}
            className="mt-5 h-[280px] w-full rounded-[var(--radius-lg)] border border-white/10 bg-black/30 p-3 font-mono text-[11px] leading-5 text-white/72 outline-none"
            placeholder="Exported snapshot will appear here."
          />
        </aside>
      </div>
    </div>
  );
}
