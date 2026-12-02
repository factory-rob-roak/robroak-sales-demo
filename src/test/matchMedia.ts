import { act } from '@testing-library/react';
import { vi } from 'vitest';

/** Replaces window.matchMedia with one whose answer the test controls. Undo with vi.unstubAllGlobals(). */
export function fakeMatchMedia(initial: boolean) {
  let matches = initial;
  const listeners = new Set<() => void>();
  const list = (media: string) =>
    ({
      media,
      get matches() {
        return matches;
      },
      addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
    }) as unknown as MediaQueryList;
  vi.stubGlobal('matchMedia', vi.fn(list));
  return {
    set(next: boolean) {
      matches = next;
      act(() => listeners.forEach((listener) => listener()));
    },
  };
}
