import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { documents } from '../../../content/documents';
import { linkedInRecommendations } from '../../../content/recommendations';
import { renderWithProviders } from '../../../test/render';
import { RecognitionSection } from './RecognitionSection';

describe('RecognitionSection', () => {
  it('shows the attributed recommendations, document cards and real file links', async () => {
    const user = userEvent.setup();
    renderWithProviders(<RecognitionSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /Kind words & credentials/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/His willingness to learn, reliability, and commitment/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I recommend him without hesitation for future employment opportunities/),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Rohit Turambekar').length).toBeGreaterThan(0);

    // LinkedIn recommendations are shown verbatim with expandable full text.
    expect(screen.getByText('Dr.-Ing. Thomas M. Buro')).toBeInTheDocument();
    expect(screen.getByText('Kostiantyn Popov')).toBeInTheDocument();
    expect(
      screen.getByText(/he developed the first playable version of the ClimateCraft Minecraft mod/),
    ).toBeInTheDocument();
    expect(screen.getByText(/Every one of our meetings was full of kindness/)).toBeInTheDocument();

    const disclosures = screen.getAllByRole('button', { name: 'Read the full recommendation' });
    expect(disclosures).toHaveLength(linkedInRecommendations.length);
    await user.click(disclosures[0]!);
    expect(
      screen.getByText(/I have had the pleasure of working with Merouane Belmokhtar/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I look forward to continuing our collaboration on future projects/),
    ).toBeInTheDocument();

    const openLinks = screen.getAllByRole('link', { name: /Open PDF/ });
    const downloadLinks = screen.getAllByRole('link', { name: 'Download' });
    expect(openLinks).toHaveLength(documents.length);
    expect(downloadLinks).toHaveLength(documents.length);

    documents.forEach((doc, index) => {
      const openLink = openLinks[index];
      const downloadLink = downloadLinks[index];
      expect(openLink).toHaveAttribute('href', doc.fileHref);
      expect(openLink).toHaveAttribute('target', '_blank');
      expect(openLink).toHaveAttribute('rel', 'noopener noreferrer');
      expect(downloadLink).toHaveAttribute('href', doc.fileHref);
      expect(downloadLink).toHaveAttribute('download', doc.downloadName);
    });
  });

  it('opens the preview dialog, switches certificate pages and closes cleanly', async () => {
    const user = userEvent.setup();
    renderWithProviders(<RecognitionSection />);

    await user.click(screen.getByRole('button', { name: /Preview Internship Certificate/i }));

    const dialog = await screen.findByRole('dialog', { name: 'Internship Certificate' });
    expect(dialog).toHaveAttribute('open');
    expect(within(dialog).getByText(/Page 1 of 2 · English preview/)).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Deutsch' }));
    await waitFor(() =>
      expect(within(dialog).getByText(/Page 2 of 2 · Deutsch preview/)).toBeInTheDocument(),
    );

    await user.click(within(dialog).getByRole('button', { name: 'Previous page' }));
    await waitFor(() =>
      expect(within(dialog).getByText(/Page 1 of 2 · English preview/)).toBeInTheDocument(),
    );

    expect(within(dialog).getByRole('link', { name: /Open PDF/ })).toHaveAttribute(
      'href',
      '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
    );
    expect(within(dialog).getByRole('link', { name: /Download PDF/ })).toHaveAttribute(
      'download',
      'Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
    );

    await user.click(within(dialog).getByRole('button', { name: 'Close preview' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
  });
});
