import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/render';
import { Header } from './Header';

describe('Header', () => {
  it('renders the primary navigation with correct section and CV links', () => {
    renderWithProviders(<Header />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
    expect(within(nav).getByRole('link', { name: 'Open Source' })).toHaveAttribute(
      'href',
      '/#open-source',
    );
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about');
    expect(within(nav).getByRole('link', { name: 'Beyond Code' })).toHaveAttribute(
      'href',
      '/#beyond-code',
    );
    expect(within(nav).getByRole('link', { name: 'Recognition' })).toHaveAttribute(
      'href',
      '/#recognition',
    );

    const cvLink = within(nav).getByRole('link', { name: /View CV/i });
    expect(cvLink).toHaveAttribute('href', '/documents/Merouane-Belmokhtar-CV.pdf');
    expect(cvLink).toHaveAttribute('target', '_blank');
    expect(cvLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(within(nav).getByRole('link', { name: 'Let’s talk' })).toHaveAttribute(
      'href',
      '/#contact',
    );
  });

  it('opens an accessible mobile menu, traps focus, closes on Escape and restores focus', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Header />);

    const trigger = screen.getByRole('button', { name: /menu/i });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);

    const dialog = await screen.findByRole('dialog', { name: 'Site menu' });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(document.body).toHaveClass('is-scroll-locked');

    const closeButton = within(dialog).getByRole('button', { name: /close/i });
    expect(closeButton).toHaveFocus();

    // Drawer includes extra section links and a direct CV download.
    expect(within(dialog).getByRole('link', { name: /Experience/i })).toHaveAttribute(
      'href',
      '/#experience',
    );
    const downloadLink = within(dialog).getByRole('link', { name: /Download CV/i });
    expect(downloadLink).toHaveAttribute('href', '/documents/Merouane-Belmokhtar-CV.pdf');
    expect(downloadLink).toHaveAttribute('download', 'Merouane-Belmokhtar-CV.pdf');

    // Shift+Tab from the first focusable element wraps to the last one.
    await user.tab({ shift: true });
    expect(within(dialog).getByRole('link', { name: /Upwork/ })).toHaveFocus();

    // Tab from the last focusable element wraps back to the close button.
    await user.tab();
    expect(closeButton).toHaveFocus();

    await user.keyboard('{Escape}');

    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
    expect(document.body).not.toHaveClass('is-scroll-locked');
    await waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Site menu' })).not.toBeInTheDocument(),
    );
    expect(trigger).toHaveFocus();
  });
});
