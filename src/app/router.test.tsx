import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/render';

describe('Application routing', () => {
  it('renders the recruiter-focused homepage, project evidence and metadata', async () => {
    renderApp(['/']);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'I build full-stack products and keep them running.',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Based in Blida, Algeria \(UTC\+1\)/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Wenari, a money tracker I built on my own' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Making book exports much smaller' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'A Minecraft mod about climate change' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Fixes I’ve sent to Yak' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Also built' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'What people say' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'Work you can open' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'About' })).not.toBeInTheDocument();

    const wenariSection = document.querySelector<HTMLElement>('#wenari');
    expect(wenariSection).not.toBeNull();
    expect(within(wenariSection as HTMLElement).getByText(/One expense, from entry to ledger/)).toBeInTheDocument();
    expect(
      within(wenariSection as HTMLElement).getAllByRole('heading', { level: 4 }).map((heading) =>
        heading.textContent?.trim(),
      ),
    ).toEqual(['Enter', 'API', 'Review', 'Save']);
    expect(document.body.textContent).not.toMatch(/documented architecture|this workspace|12 testers/i);
    expect(
      screen.getByText('I recommend him without hesitation for future employment opportunities.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('He combines creativity with execution and consistently delivers results.'),
    ).toBeInTheDocument();

    await waitFor(() =>
      expect(document.title).toBe('Merouane Belmokhtar — Full-Stack Product Engineer'),
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://merouanos.com/',
    );
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(
      /builds full-stack products and keeps them running/i,
    );
    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
      'download',
      'Merouane-Belmokhtar-CV.pdf',
    );
  });

  it('navigates into a case study and returns with browser-style history', async () => {
    const user = userEvent.setup();
    const { router } = renderApp(['/']);

    await screen.findByRole('heading', {
      level: 1,
      name: 'I build full-stack products and keep them running.',
    });

    await user.click(screen.getByRole('link', { name: 'Wenari case study' }));

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Wenari, a money tracker I built on my own',
      }),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(document.title).toBe('Wenari — a money tracker built solo — Merouane Belmokhtar'),
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://merouanos.com/work/wenari',
    );

    await act(async () => {
      await router.navigate(-1);
    });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'I build full-stack products and keep them running.',
      }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Merouane Belmokhtar — Full-Stack Product Engineer');
  });

  it.each([
    [
      '/work/wenari',
      'Wenari, a money tracker I built on my own',
      'Wenari — a money tracker built solo — Merouane Belmokhtar',
    ],
    [
      '/work/occibo',
      'Making book exports much smaller',
      'Occibo — smaller book export archives — Merouane Belmokhtar',
    ],
    [
      '/work/climatecraft',
      'A Minecraft mod about climate change',
      'ClimateCraft — a Minecraft climate mod — Merouane Belmokhtar',
    ],
    [
      '/open-source/yak',
      'Fixes I’ve sent to Yak',
      'Yak pull requests — Rust and SWC — Merouane Belmokhtar',
    ],
  ])('renders %s directly with route-specific content and metadata', async (path, heading, title) => {
    renderApp([path]);

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe(title));
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://merouanos.com${path}`,
    );
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBeTruthy();
  });

  it('shows the 404 page with noindex metadata for unknown routes', async () => {
    renderApp(['/this-page-does-not-exist']);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'This page is not here.' }),
    ).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe('Page not found — Merouane Belmokhtar'));
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    );
    expect(screen.getByRole('link', { name: 'Back to the homepage' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});
