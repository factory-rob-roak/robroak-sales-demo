import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fakeMatchMedia } from '../../../test/matchMedia';
import { THREE_COLUMNS_QUERY, useThreeColumnLayout } from './useThreeColumnLayout';

function Harness() {
  return <p>{useThreeColumnLayout() ? 'three columns' : 'stacked'}</p>;
}

describe('useThreeColumnLayout', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('follows the three-column media query as it starts and stops matching', () => {
    const media = fakeMatchMedia(false);
    render(<Harness />);
    expect(screen.getByText('stacked')).toBeInTheDocument();
    expect(window.matchMedia).toHaveBeenCalledWith(THREE_COLUMNS_QUERY);
    media.set(true);
    expect(screen.getByText('three columns')).toBeInTheDocument();
    media.set(false);
    expect(screen.getByText('stacked')).toBeInTheDocument();
  });

  it('uses the stacked layout where matchMedia is not available', () => {
    vi.stubGlobal('matchMedia', undefined);
    render(<Harness />);
    expect(screen.getByText('stacked')).toBeInTheDocument();
  });
});
