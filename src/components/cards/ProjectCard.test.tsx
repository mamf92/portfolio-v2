import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import ProjectCard from './ProjectCard.tsx';
import type { Project } from '../../data/projects.ts';

const baseProject: Project = {
  id: 'test-project',
  title: 'Test Project',
  summary: 'A short summary.',
  description: 'A longer description of the test project.',
  techStack: ['React', 'TypeScript'],
  liveUrl: 'https://example.com',
  repoUrl: 'https://github.com/example/test-project',
  imageUrl: '/assets/images/test.webp',
  imageAlt: 'Screenshot of the test project.',
};

function renderCard(project: Project = baseProject, index = 1) {
  return render(
    <MemoryRouter>
      <ProjectCard project={project} index={index} />
    </MemoryRouter>
  );
}

describe('ProjectCard', () => {
  it('shows the title, description and tech stack', () => {
    renderCard();
    expect(
      screen.getByRole('heading', { name: 'Test Project' })
    ).toBeInTheDocument();
    expect(screen.getByText(baseProject.summary)).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('shows at most four tags and counts the rest', () => {
    renderCard({
      ...baseProject,
      techStack: ['A', 'B', 'C', 'D', 'E', 'F'],
    });
    expect(screen.getByText('D')).toBeInTheDocument();
    expect(screen.queryByText('E')).not.toBeInTheDocument();
    expect(screen.getByText('+2 more')).toBeInTheDocument();
  });

  it('labels school projects', () => {
    renderCard({ ...baseProject, school: true });
    expect(screen.getByText('Noroff school project')).toBeInTheDocument();
  });

  it('shows the image with its alt text', () => {
    renderCard();
    expect(
      screen.getByRole('img', { name: baseProject.imageAlt })
    ).toHaveAttribute('src', baseProject.imageUrl);
  });

  it('opens the live site and the README in a new tab', () => {
    renderCard();
    const live = screen.getByRole('link', { name: /visit website/i });
    const repo = screen.getByRole('link', { name: /read readme/i });

    expect(live).toHaveAttribute('href', baseProject.liveUrl);
    expect(repo).toHaveAttribute('href', baseProject.repoUrl);
    for (const link of [live, repo]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute(
        'rel',
        expect.stringContaining('noreferrer')
      );
    }
  });

  it('links to the project details page', () => {
    renderCard();
    expect(
      screen.getByRole('link', { name: /project details/i })
    ).toHaveAttribute('href', '/projects/test-project');
  });

  it('leaves out the live link when there is no live URL', () => {
    renderCard({ ...baseProject, liveUrl: undefined });
    expect(
      screen.queryByRole('link', { name: /visit website/i })
    ).not.toBeInTheDocument();
  });

  it('shows a numbered placeholder when there is no image', () => {
    renderCard({ ...baseProject, imageUrl: undefined }, 3);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Project 03')).toBeInTheDocument();
  });
});
