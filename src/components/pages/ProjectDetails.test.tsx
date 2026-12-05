import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import ProjectDetails from './ProjectDetails.tsx';
import { projects } from '../../data/projects.ts';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<p>Home page</p>} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProjectDetails', () => {
  it.each(projects)('renders the details for $id', (project) => {
    renderAt(`/projects/${project.id}`);

    expect(
      screen.getByRole('heading', { level: 1, name: project.title })
    ).toBeInTheDocument();
    expect(screen.getByText(project.description)).toBeInTheDocument();
    for (const tech of project.techStack) {
      expect(screen.getByText(tech)).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: /read readme/i })).toHaveAttribute(
      'href',
      project.repoUrl
    );

    const live = screen.queryByRole('link', { name: /visit website/i });
    if (project.liveUrl) {
      expect(live).toHaveAttribute('href', project.liveUrl);
    } else {
      expect(live).not.toBeInTheDocument();
    }
  });

  it.each(projects.filter((project) => project.features?.length))(
    'lists every key feature for $id',
    (project) => {
      renderAt(`/projects/${project.id}`);
      const heading = screen.getByRole('heading', { name: 'Key features' });
      const list = heading.parentElement!.querySelector('ul')!;
      expect(within(list).getAllByRole('listitem')).toHaveLength(
        project.features!.length
      );
    }
  );

  it('shows a not found message for an unknown id', () => {
    renderAt('/projects/does-not-exist');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Project not found' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back home/i })).toHaveAttribute(
      'href',
      '/'
    );
  });

  it('links to the next project, wrapping around at the end', () => {
    renderAt(`/projects/${projects[0].id}`);
    expect(
      screen.getByRole('link', { name: new RegExp(`next project`, 'i') })
    ).toHaveAttribute('href', `/projects/${projects[1].id}`);
  });

  it('wraps from the last project back to the first', () => {
    renderAt(`/projects/${projects[projects.length - 1].id}`);
    expect(screen.getByRole('link', { name: /next project/i })).toHaveAttribute(
      'href',
      `/projects/${projects[0].id}`
    );
  });

  it('has the side navigation and a skip link', () => {
    renderAt(`/projects/${projects[0].id}`);
    expect(
      screen.getByRole('navigation', { name: 'Main navigation' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Skip to content' })
    ).toHaveAttribute('href', '#main-content');
  });
});
