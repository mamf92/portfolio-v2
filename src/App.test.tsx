import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App.tsx';
import { projects } from './data/projects.ts';
import { experienceSection } from './data/featured.ts';
import { liveSections } from './data/content.ts';
import { contentSections } from './data/sections.ts';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe('App routes', () => {
  it('renders every section on the home page', () => {
    renderAt('/');
    for (const name of [
      'Featured project',
      'More projects',
      'Get in touch',
      experienceSection.title,
    ]) {
      expect(
        screen.getByRole('heading', { level: 2, name })
      ).toBeInTheDocument();
    }
  });

  it('shows a card for every project on the home page', () => {
    renderAt('/');
    for (const project of projects) {
      expect(
        screen.getByRole('heading', { level: 3, name: project.title })
      ).toBeInTheDocument();
    }
    expect(
      screen.getAllByRole('link', { name: /project details/i })
    ).toHaveLength(projects.length);
  });

  it('shows every stop on the experience timeline', () => {
    renderAt('/');
    const list = screen.getByRole('list', { name: 'My path so far' });
    expect(list.querySelectorAll('li')).toHaveLength(
      experienceSection.timeline.length
    );
  });

  it('renders a project page from its URL', () => {
    const [project] = projects;
    renderAt(`/projects/${project.id}`);
    expect(
      screen.getByRole('heading', { level: 1, name: project.title })
    ).toBeInTheDocument();
  });

  for (const kind of ['writing', 'lab'] as const) {
    const { title, path } = contentSections[kind];
    it(`shows ${title} only once something is published`, () => {
      renderAt('/');
      expect(
        screen.queryByRole('heading', { level: 2, name: title }) !== null
      ).toBe(liveSections[kind]);
    });

    it.runIf(!liveSections[kind])(
      `sends ${path} back home while ${title} is hidden`,
      () => {
        renderAt(path);
        expect(
          screen.getByRole('heading', { level: 2, name: 'Get in touch' })
        ).toBeInTheDocument();
      }
    );
  }
});
