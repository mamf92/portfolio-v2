import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from './Header.tsx';
import { liveSections } from '../../data/content.ts';

const allLinks = [
  ['About me', '#about'],
  ['Experience', '#experience'],
  ['Featured project', '#featured'],
  ['More projects', '#projects'],
  ['Writing', '#writing'],
  ['UI lab', '#lab'],
  ['Contact me', '#contact'],
] as const;

const expectedLinks = allLinks.filter(
  ([, href]) =>
    (href !== '#writing' || liveSections.writing) &&
    (href !== '#lab' || liveSections.lab)
);

describe('Header', () => {
  it('lists every section in the main navigation', () => {
    render(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Main navigation' });
    const links = within(nav).getAllByRole('link');

    expect(links.map((link) => link.getAttribute('aria-label'))).toEqual(
      expectedLinks.map(([label]) => label)
    );
    for (const [label, href] of expectedLinks) {
      expect(within(nav).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href
      );
    }
  });

  it('marks About me as the current section to start with', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'About me' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('moves the current marker to the clicked section', async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(screen.getByRole('link', { name: 'Contact me' }));

    expect(screen.getByRole('link', { name: 'Contact me' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByRole('link', { name: 'About me' })).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('has a logo link back to the top', () => {
    render(<Header />);
    expect(
      screen.getByRole('link', { name: 'Go to the top of the page.' })
    ).toHaveAttribute('href', '#');
  });
});
