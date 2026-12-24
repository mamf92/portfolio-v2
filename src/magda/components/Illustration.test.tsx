import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import Illustration from './Illustration';

it.each(['gaudi', 'adriatic', 'rivers'] as const)(
  'shows the photo first and flips %s only on request',
  (id) => {
    render(<Illustration id={id} city="Example" className="w-full" />);
    const button = screen.getByRole('button', { name: 'Ilustracja · Example' });
    expect(button).toHaveAttribute('data-flipped', 'false');
    if (id !== 'gaudi') expect(screen.getByText(/CC BY-SA/)).toBeVisible();
    fireEvent.click(button);
    expect(button).toHaveAccessibleName('Zdjęcie · Example');
    expect(button).toHaveAttribute('data-flipped', 'true');
    expect(screen.queryByText(/CC BY-SA/)).toBeNull();
    fireEvent.click(button);
    expect(button).toHaveAttribute('data-flipped', 'false');
  }
);
