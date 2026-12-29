import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../test/render';
import { InterestExplorer } from './InterestExplorer';

describe('InterestExplorer', () => {
  it('switches the editorial note on click and keeps tab semantics intact', async () => {
    const user = userEvent.setup();
    renderWithProviders(<InterestExplorer />);

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(5);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('tabpanel')).toHaveTextContent(/Wenari/);

    const openSourceTab = tabs[2];
    expect(openSourceTab).toBeDefined();
    if (!openSourceTab) return;

    await user.click(openSourceTab);

    expect(openSourceTab).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'false');
    await waitFor(() =>
      expect(screen.getByRole('tabpanel')).toHaveTextContent(/Rust and SWC inside Yak/),
    );
  });

  it('supports arrow, Home and End keys with roving focus', async () => {
    const user = userEvent.setup();
    renderWithProviders(<InterestExplorer />);

    const tabs = screen.getAllByRole('tab');
    const first = tabs[0];
    const last = tabs[4];
    expect(first).toBeDefined();
    expect(last).toBeDefined();
    if (!first || !last) return;

    first.focus();
    await user.keyboard('{ArrowRight}');
    expect(tabs[1]).toHaveFocus();
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{End}');
    expect(last).toHaveFocus();
    expect(last).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowRight}');
    expect(first).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(last).toHaveFocus();
  });
});
