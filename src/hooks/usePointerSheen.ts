import { useCallback } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

/**
 * Updates CSS --mx / --my custom properties directly on the hovered surface
 * for GPU-composited Liquid Light Sheen tracking without React re-renders.
 */
export function usePointerSheen<T extends HTMLElement>() {
  return useCallback((event: ReactPointerEvent<T>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x.toFixed(1)}px`);
    el.style.setProperty('--my', `${y.toFixed(1)}px`);
  }, []);
}
