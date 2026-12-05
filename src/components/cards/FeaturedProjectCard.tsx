import { Link } from 'react-router';
import { ArrowRight, Check } from '../icons.tsx';
import type { Project } from '../../data/projects.ts';

type FeaturedProjectCardProps = {
  project: Project;
};

export default function FeaturedProjectCard({
  project,
}: FeaturedProjectCardProps) {
  return (
    <article className="grid overflow-hidden rounded-lg bg-white shadow-md lg:grid-cols-5">
      {project.imageUrl && (
        <div className="bg-lightgrey aspect-video lg:col-span-3 lg:aspect-auto">
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            className="h-full w-full object-cover object-left-top"
          />
        </div>
      )}

      <div className="flex flex-col gap-6 p-6 lg:col-span-2 lg:p-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-2xl leading-tight font-bold text-black">
            {project.title}
          </h3>
          <p className="text-darkgrey text-base leading-7">{project.summary}</p>
        </div>

        {project.features && (
          <ul className="flex flex-col gap-2" aria-label="Highlights">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check
                  className="text-funpink mt-0.5 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-darkgrey text-sm leading-6">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-darkgrey rounded-full border border-black px-3 py-1 text-xs font-semibold tracking-widest uppercase"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-funpink hover:bg-funpurple inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold text-white transition-colors duration-300"
            >
              Visit website
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-black px-4 py-3 text-sm font-semibold text-black transition-colors duration-300 hover:bg-black hover:text-white"
          >
            Project details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
