import { useMemo, useState } from 'react';
import { defaultSlide1Snapshot } from './defaultSnapshot';
import type { BlockBox, BlockProps, Slide1BlockId, Slide1Snapshot } from './types';

function cloneSnapshot(snapshot: Slide1Snapshot): Slide1Snapshot {
  return JSON.parse(JSON.stringify(snapshot)) as Slide1Snapshot;
}

export function useSlide1EditorState() {
  const [snapshot, setSnapshot] = useState<Slide1Snapshot>(() => cloneSnapshot(defaultSlide1Snapshot));
  const [selectedBlockId, setSelectedBlockId] = useState<Slide1BlockId>('hero-title');

  const selectedBlock = useMemo(() => snapshot.blocks[selectedBlockId], [selectedBlockId, snapshot.blocks]);

  const updateBlockBox = (id: Slide1BlockId, box: Partial<BlockBox>) => {
    setSnapshot((current) => ({
      ...current,
      blocks: {
        ...current.blocks,
        [id]: {
          ...current.blocks[id],
          box: {
            ...current.blocks[id].box,
            ...box,
          },
        },
      },
    }));
  };

  const updateBlockProps = (id: Slide1BlockId, props: Partial<BlockProps>) => {
    setSnapshot((current) => ({
      ...current,
      blocks: {
        ...current.blocks,
        [id]: {
          ...current.blocks[id],
          props: {
            ...current.blocks[id].props,
            ...props,
          },
        },
      },
    }));
  };

  const resetSnapshot = () => {
    setSnapshot(cloneSnapshot(defaultSlide1Snapshot));
    setSelectedBlockId('hero-title');
  };

  return {
    snapshot,
    setSnapshot,
    selectedBlockId,
    selectedBlock,
    setSelectedBlockId,
    updateBlockBox,
    updateBlockProps,
    resetSnapshot,
  };
}
