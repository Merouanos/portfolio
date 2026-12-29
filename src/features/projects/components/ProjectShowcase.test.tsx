import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { wenariArchitecture } from '../../../content/wenari';
import { renderWithProviders } from '../../../test/render';
import { ArchitectureExplorer } from './ArchitectureExplorer';
import { WenariFeatureCard } from './WenariFeatureCard';

describe('WenariFeatureCard', () => {
  it('renders the project evidence, case-study link and a keyboard-accessible disclosure', async () => {
    const user = userEvent.setup();
    renderWithProviders(<WenariFeatureCard />);

    expect(screen.getByRole('heading', { level: 3, name: 'Wenari' })).toBeInTheDocument();
    expect(screen.getByText('140+')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();

    const caseStudyLink = screen.getByRole('link', { name: /Read the Wenari case study/i });
    expect(caseStudyLink).toHaveAttribute('href', '/work/wenari');

    const webAppLink = screen.getByRole('link', { name: /Open the web app/i });
    expect(webAppLink).toHaveAttribute('href', 'https://wenari-mobile.vercel.app/');
    expect(webAppLink).toHaveAttribute('target', '_blank');
    expect(webAppLink).toHaveAttribute('rel', 'noopener noreferrer');

    const playLink = screen.getByRole('link', { name: /Google Play/i });
    expect(playLink).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=com.wenari.app',
    );
    expect(playLink).toHaveAttribute('target', '_blank');
    expect(playLink).toHaveAttribute('rel', 'noopener noreferrer');

    const disclosure = screen.getByRole('button', { name: /Inside the architecture/i });
    expect(disclosure).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Mobile client → API → ledger')).not.toBeInTheDocument();

    await user.click(disclosure);

    expect(disclosure).toHaveAttribute('aria-expanded', 'true');
    const panelId = disclosure.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    expect(screen.getByText('Mobile client → API → ledger')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL + Cloudflare R2')).toBeInTheDocument();

    await user.click(disclosure);
    await waitFor(() => expect(disclosure).toHaveAttribute('aria-expanded', 'false'));
  });
});

describe('ArchitectureExplorer', () => {
  it('lets visitors inspect each layer with pressed-state buttons', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ArchitectureExplorer
        nodes={wenariArchitecture.nodes}
        flowNote={wenariArchitecture.flowNote}
      />,
    );

    const clientButton = screen.getByRole('button', { name: /Mobile client/i });
    const apiButton = screen.getByRole('button', { name: /API & AI orchestration/i });
    expect(clientButton).toHaveAttribute('aria-pressed', 'true');
    expect(apiButton).toHaveAttribute('aria-pressed', 'false');

    await user.click(apiButton);

    expect(apiButton).toHaveAttribute('aria-pressed', 'true');
    expect(clientButton).toHaveAttribute('aria-pressed', 'false');
    await waitFor(() =>
      expect(screen.getByText(/All AI workflows — text and voice entry/)).toBeInTheDocument(),
    );
    expect(screen.getByText(wenariArchitecture.flowNote)).toBeInTheDocument();
  });
});
