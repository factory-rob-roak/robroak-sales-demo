import { useSyncExternalStore } from 'react';

/** Must match the three-column media query in Editor.module.css. */
export const THREE_COLUMNS_QUERY = '(width >= 75rem)';

function subscribe(onChange: () => void): () => void {
  if (typeof window.matchMedia !== 'function') return () => {};
  const list = window.matchMedia(THREE_COLUMNS_QUERY);
  list.addEventListener('change', onChange);
  return () => list.removeEventListener('change', onChange);
}

function matches(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(THREE_COLUMNS_QUERY).matches;
}

/** Whether the editor shows its three columns side by side, so DOM and focus order can follow the visible order. */
export function useThreeColumnLayout(): boolean {
  return useSyncExternalStore(subscribe, matches);
}
