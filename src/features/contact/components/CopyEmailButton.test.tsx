import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { CopyEmailButton } from './CopyEmailButton';

const EMAIL = 'jessemerouane@gmail.com';

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
const originalExecCommandDescriptor = Object.getOwnPropertyDescriptor(document, 'execCommand');

function setClipboard(value: unknown): void {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value,
  });
}

function setExecCommand(value: unknown): void {
  Object.defineProperty(document, 'execCommand', {
    configurable: true,
    writable: true,
    value,
  });
}

afterEach(() => {
  if (originalClipboardDescriptor) {
    Object.defineProperty(navigator, 'clipboard', originalClipboardDescriptor);
  } else {
    Reflect.deleteProperty(navigator, 'clipboard');
  }
  if (originalExecCommandDescriptor) {
    Object.defineProperty(document, 'execCommand', originalExecCommandDescriptor);
  } else {
    Reflect.deleteProperty(document, 'execCommand');
  }
});

describe('CopyEmailButton', () => {
  it('copies the address with the Clipboard API and announces success', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    setClipboard({ writeText });

    renderWithProviders(<CopyEmailButton email={EMAIL} />);

    expect(screen.getByRole('link', { name: EMAIL })).toHaveAttribute('href', `mailto:${EMAIL}`);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent(/Opens in your email app/);

    await user.click(screen.getByRole('button', { name: /copy email/i }));

    expect(writeText).toHaveBeenCalledWith(EMAIL);
    await waitFor(() => expect(status).toHaveTextContent('Email address copied to clipboard.'));
    expect(screen.getByRole('button', { name: /copied/i })).toBeInTheDocument();
  });

  it('falls back to execCommand when the Clipboard API is unavailable', async () => {
    const user = userEvent.setup();
    setClipboard(undefined);
    const execCommand = vi.fn().mockReturnValue(true);
    setExecCommand(execCommand);

    renderWithProviders(<CopyEmailButton email={EMAIL} />);
    await user.click(screen.getByRole('button', { name: /copy email/i }));

    expect(execCommand).toHaveBeenCalledWith('copy');
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent('Email address copied to clipboard.'),
    );
  });

  it('shows an explicit error message when both copy paths fail', async () => {
    const user = userEvent.setup();
    setClipboard({ writeText: vi.fn().mockRejectedValue(new Error('denied')) });
    setExecCommand(vi.fn().mockReturnValue(false));

    renderWithProviders(<CopyEmailButton email={EMAIL} />);
    await user.click(screen.getByRole('button', { name: /copy email/i }));

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(/Copy isn’t available here/),
    );
    expect(screen.getByRole('button', { name: /copy email/i })).toBeInTheDocument();
  });
});
