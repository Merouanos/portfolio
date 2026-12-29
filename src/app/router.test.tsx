import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/render';

describe('Application routing', () => {
  it('renders the homepage overview with metadata, canonical URL and the Algerian identity', async () => {
    renderApp(['/']);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /build products and the systems behind them/i,
      }),
    ).toBeInTheDocument();

    await waitFor(
      () => expect(document.title).toBe('Merouane Belmokhtar — Full-Stack Product Engineer'),
      { timeout: 5000 },
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://merouanos.com/',
    );
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(
      /Full-Stack Product Engineer in Blida, Algeria/,
    );

    // Flag SVG + accessible location text in the hero.
    const flag = document.querySelector('header + main svg[viewBox="0 0 900 600"]');
    expect(flag).toBeTruthy();
    expect(screen.getAllByText(/Blida, Algeria/).length).toBeGreaterThan(0);

    // Key homepage sections exist as landmarks/headings (below-the-fold chapters load lazily).
    expect(screen.getByRole('heading', { level: 3, name: 'Wenari' })).toBeInTheDocument();
    expect(
      await screen.findByRole(
        'heading',
        { level: 2, name: /Kind words & credentials/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole(
        'heading',
        { level: 2, name: /Have a meaningful problem to solve/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
    // Phone number and email are easy to find in the contact panel and footer.
    const phoneLinks = screen.getAllByRole('link', { name: '+213 562 745 735' });
    expect(phoneLinks.length).toBeGreaterThanOrEqual(2);
    expect(phoneLinks[0]).toHaveAttribute('href', 'tel:+213562745735');
  });

  it('navigates from the homepage to a case study and back with browser-style history', async () => {
    const user = userEvent.setup();
    const { router } = renderApp(['/']);

    await screen.findByRole('heading', {
      level: 1,
      name: /build products and the systems behind them/i,
    });

    await user.click(screen.getByRole('link', { name: /Read the Wenari case study/i }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Wenari' }, { timeout: 5000 }),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(document.title).toBe('Wenari case study — AI personal finance app — Merouane Belmokhtar'),
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://merouanos.com/work/wenari',
    );

    // JSON-LD for the case study is injected once the route's metadata settles.
    await waitFor(() =>
      expect(document.getElementById('page-json-ld')?.textContent).toMatch(/SoftwareApplication/),
    );

    await act(async () => {
      await router.navigate(-1);
    });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /build products and the systems behind them/i,
      }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Merouane Belmokhtar — Full-Stack Product Engineer');
  });

  it.each([
    [
      '/work/occibo',
      'Occibo Studio',
      'Occibo Studio case study — product engineering — Merouane Belmokhtar',
    ],
    [
      '/work/climatecraft',
      'ClimateCraft',
      'ClimateCraft case study — climate simulation mod — Merouane Belmokhtar',
    ],
    [
      '/open-source/yak',
      'Yak',
      'Yak contributions — Rust & SWC compiler notes — Merouane Belmokhtar',
    ],
  ])('renders %s directly with its own metadata', async (path, heading, expectedTitle) => {
    renderApp([path]);

    expect(
      await screen.findByRole('heading', { level: 1, name: heading }, { timeout: 5000 }),
    ).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe(expectedTitle));
    if (path === '/work/occibo') {
      expect(
        await screen.findByText(
          /public Occibo site currently describes the product as in development\/internal testing/i,
        ),
      ).toBeInTheDocument();
    }
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://merouanos.com${path}`,
    );
  });

  it('shows a meaningful 404 page with noindex metadata for unknown routes', async () => {
    renderApp(['/this-page-does-not-exist']);

    expect(
      await screen.findByRole('heading', { level: 1, name: /This page isn’t in the ledger/i }),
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
