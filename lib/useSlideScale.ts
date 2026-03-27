import { useEffect, useState } from 'react';

const BASE_WIDTH = 1920;
const BASE_HEIGHT = 1080;

export function useSlideScale() {
  const [scaleProps, setScaleProps] = useState({ scale: 1, isCompact: false });

  useEffect(() => {
    const handleResize = () => {
      const width = Math.max(window.innerWidth - 64, 320);
      const height = Math.max(window.innerHeight - 64, 320);
      const scaleX = width / BASE_WIDTH;
      const scaleY = height / BASE_HEIGHT;
      const scale = Math.min(scaleX, scaleY);
      const compactMode = window.innerWidth < 1180 || window.innerHeight < 760;

      setScaleProps({ scale, isCompact: compactMode });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return scaleProps;
}
