import React from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import TchatReader from './TchatReader';

describe('<TchatReader />', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: 'm1', userId: 'alex', message: 'Nouveau message', heure: '20261223220000' }],
    }));
    vi.stubGlobal('setInterval', vi.fn(() => 1));
    vi.stubGlobal('clearInterval', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('loads and displays messages using JSON Server v1 query syntax', async () => {
    render(<TchatReader nickname="alex" />);

    expect(await screen.findByText('Nouveau message')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('heure%3Agte=20200707000000&_sort=-heure')
    );
  });
});
