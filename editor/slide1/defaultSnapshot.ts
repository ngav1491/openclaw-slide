import type { Slide1Snapshot } from './types';

import snapshotData from '../../error_images/slide-1-snapshot.json';
import { slide1DefaultContent } from './slide1Content';

const parsedSnapshot = snapshotData as Slide1Snapshot;

export const defaultSlide1Snapshot: Slide1Snapshot = {
  ...parsedSnapshot,
  blocks: Object.fromEntries(
    Object.entries(parsedSnapshot.blocks).map(([id, block]) => [
      id,
      {
        ...block,
        props: {
          ...(id === 'hero-description' ? { descriptionFontSize: block.props?.fontSize } : {}),
          ...(String(id).startsWith('metric-') ? { labelFontSize: 12, descriptionFontSize: 14 } : {}),
          ...(String(id).startsWith('pillar-') || String(id).startsWith('mini-') ? { subtitleFontSize: 14 } : {}),
          ...block.props,
        },
        content: {
          ...slide1DefaultContent[id as keyof typeof slide1DefaultContent],
          ...(block.content ?? {}),
        },
      },
    ])
  ) as Slide1Snapshot['blocks'],
};
