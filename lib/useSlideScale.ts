import { useEffect, useState } from 'react';

const BASE_WIDTH = 1600;
const BASE_HEIGHT = 900;

export function useSlideScale() {
  const [scaleProps, setScaleProps] = useState({ scale: 1, isCompact: false });

  useEffect(() => {
    const handleResize = () => {
      const compactMode = window.innerWidth < 1240 || window.innerHeight < 760;

      if (compactMode) {
        setScaleProps({ scale: 1, isCompact: true });
        return;
      }

      const width = Math.max(window.innerWidth - 48, 320);
      const height = Math.max(window.innerHeight - 48, 320);
      const scaleX = width / BASE_WIDTH;
      const scaleY = height / BASE_HEIGHT;

      setScaleProps({ scale: Math.min(scaleX, scaleY), isCompact: false });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return scaleProps;
}
