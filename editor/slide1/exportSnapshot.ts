import type { Slide1Snapshot } from './types';

export function exportSlide1Snapshot(snapshot: Slide1Snapshot) {
  const payload = JSON.stringify(snapshot, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'slide-1-snapshot.json';
  link.click();
  URL.revokeObjectURL(url);
  return payload;
}
