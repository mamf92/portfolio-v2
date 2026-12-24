import { fireEvent, render, screen, within } from '@testing-library/react';
import { it, afterEach, expect, vi } from 'vitest';
import { sampleMission } from '../test/sampleMission';
import Mission from './Mission';

afterEach(() => {
  window.localStorage.clear();
  vi.unstubAllGlobals();
});

it('keeps progress through check-in, postcard flips and a change of destination', () => {
  vi.stubGlobal('scrollTo', vi.fn());
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  const open = () =>
    render(
      <Mission
        content={sampleMission}
        onToggleLang={vi.fn()}
        onLock={vi.fn()}
      />
    );
  const click = (name: string | RegExp) =>
    fireEvent.click(screen.getByRole('button', { name }));
  const enter = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } });
  const first = open();
  click('Rozpocznij odprawę');
  enter(screen.getByRole('textbox'), 'blue');
  click('Sprawdź');
  click('Przejdź do bagażu');
  const grid = within(screen.getByRole('grid')).getAllByRole('button');
  for (const index of [0, 3, 11, 13, 22, 24, 33, 35])
    fireEvent.click(grid[index]);
  click('Przejdź do odlotów');
  for (const dest of sampleMission.destinations) {
    enter(screen.getAllByRole('textbox')[0], dest.city);
    enter(screen.getAllByRole('combobox')[0], '1');
    fireEvent.click(screen.getAllByRole('button', { name: 'Sprawdź' })[0]);
  }
  click('Zobacz kierunki');
  first.unmount();
  open();
  click('Ilustracja · Beta');
  expect(screen.queryByRole('dialog')).toBeNull();
  click(/^Beta /);
  click('Jeszcze nie');
  click(/^Gamma /);
  click('Tak, lecimy!');
  expect(
    screen.getByRole('heading', { name: 'ANNO, LECIMY DO GAMMY!' })
  ).toBeVisible();
  click('Zobacz inne kierunki');
  click(/^Alfa /);
  click('Tak, lecimy!');
  expect(
    screen.getByRole('article', { name: 'Karta pokładowa' })
  ).toHaveTextContent('AAA');
});
