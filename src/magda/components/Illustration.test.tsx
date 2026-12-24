import { fireEvent, render, screen, act } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import Illustration from './Illustration';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function mount(reducedMotion = false) {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
  render(<Illustration id="gaudi" city="Example" className="w-full" />);
  const button = screen.getByRole('button', { name: /Example/ });
  fireEvent.load(button.querySelectorAll('img')[1]);
  return button;
}

it('previews the photo once and returns to the illustration', () => {
  const button = mount();
  act(() => vi.advanceTimersByTime(1500));
  expect(button).toHaveAttribute('aria-pressed', 'true');
  act(() => vi.advanceTimersByTime(1500));
  expect(button).toHaveAttribute('aria-pressed', 'false');
});

it('leaves the visitor in control after a tap during the preview', () => {
  const button = mount();
  act(() => vi.advanceTimersByTime(1500));
  fireEvent.click(button);
  fireEvent.click(button);
  act(() => vi.runAllTimers());
  expect(button).toHaveAttribute('aria-pressed', 'true');
});

it('skips the automatic flip with reduced motion but still allows taps', () => {
  const button = mount(true);
  act(() => vi.advanceTimersByTime(1500));
  expect(button).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-pressed', 'true');
});
