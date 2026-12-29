import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { documents } from '../../../content/documents';
import { renderWithProviders } from '../../../test/render';
import { RecognitionSection } from './RecognitionSection';

describe('RecognitionSection', () => {
  it('shows the attributed recommendation, document cards and real file links', () => {
    renderWithProviders(<RecognitionSection />);

    expect(
      screen.getByRole('heading', { level: 2, name: /Endorsement & credentials/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/His willingness to learn, reliability, and commitment/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I recommend him without hesitation for future employment opportunities/),
    ).toBeInTheDocument();
    expect(screen.getByText('Rohit Turambekar')).toBeInTheDocument();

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
