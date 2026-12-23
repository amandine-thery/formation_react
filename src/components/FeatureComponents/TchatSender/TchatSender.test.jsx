import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import TchatSender from './TchatSender';

describe('<TchatSender />', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test('sends the message and clears the input after success', async () => {
    render(<TchatSender nickname="alex" />);

    const input = screen.getByPlaceholderText('Saisissez votre message');
    fireEvent.change(input, { target: { value: '  Bonjour  ' } });
    fireEvent.click(screen.getByRole('button'));

    await waitFor(() => expect(fetch).toHaveBeenCalledOnce());
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe('http://localhost:4456/messages');
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toMatchObject({
      userId: 'alex',
      message: 'Bonjour',
    });
    expect(JSON.parse(options.body).heure).toMatch(/^\d{14}$/);
    await waitFor(() => expect(input).toHaveValue(''));
  });

  test('shows a readable error and keeps the message when sending fails', async () => {
    fetch.mockRejectedValueOnce(new Error('Connection refused'));
    render(<TchatSender nickname="alex" />);

    const input = screen.getByPlaceholderText('Saisissez votre message');
    fireEvent.change(input, { target: { value: 'À renvoyer' } });
    fireEvent.click(screen.getByRole('button'));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Envoi impossible');
    expect(input).toHaveValue('À renvoyer');
  });
});
