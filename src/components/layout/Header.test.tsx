import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/render';
import { Header } from './Header';

describe('Header', () => {
  it('renders concise, useful navigation with a direct CV download', () => {
    renderWithProviders(<Header />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
    expect(within(nav).queryByRole('link', { name: 'About' })).not.toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/Merouanos',
    );
    expect(within(nav).getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/merouane-belmokhtar-a083a2338/',
    );
    expect(within(nav).getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:jessemerouane@gmail.com',
    );

    const cvLink = within(nav).getByRole('link', { name: /CV/ });
    expect(cvLink).toHaveAttribute('href', '/documents/Merouane-Belmokhtar-CV.pdf');
    expect(cvLink).toHaveAttribute('target', '_blank');
    expect(cvLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
