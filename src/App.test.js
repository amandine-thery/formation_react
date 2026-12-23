import React from 'react';
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }));
  vi.stubGlobal('setInterval', vi.fn(() => 1));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('renders the chat application', () => {
  render(React.createElement(App));
  expect(screen.getByText(/Bonjour/)).toBeInTheDocument();
});
