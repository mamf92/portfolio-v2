import { Link } from 'react-router';
import { ArrowRight } from '../icons.tsx';
import type { Project } from '../../data/projects.ts';

type ProjectCardProps = {
  project: Project;
  index: number;
};

const MAX_TAGS = 4;

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const tags = project.techStack.slice(0, MAX_TAGS);
  const hiddenTags = project.techStack.length - tags.length;

  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-lg bg-white shadow-md transition-shadow duration-300 hover:shadow-lg">
      <div className="bg-lightgrey flex h-56 items-center justify-center overflow-hidden">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <span className="text-grey text-sm font-semibold tracking-widest uppercase">
            Project {String(index).padStart(2, '0')}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-2">
          {project.school && (
            <p className="text-grey text-xs font-semibold tracking-widest uppercase">
              Noroff school project
            </p>
          )}
          <h3 className="text-xl leading-tight font-semibold text-black">
            {project.title}
          </h3>
          <p className="text-darkgrey text-sm leading-6">{project.summary}</p>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {tags.map((tech) => (
            <li
              key={tech}
              className="text-darkgrey rounded-full border border-black px-3 py-1 text-xs font-semibold tracking-widest uppercase"
            >
              {tech}
            </li>
          ))}
          {hiddenTags > 0 && (
            <li className="text-grey px-1 py-1 text-xs font-semibold tracking-widest uppercase">
              +{hiddenTags} more
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-col gap-3 pt-2">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-funpink hover:bg-pinkdark inline-flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-300"
              >
                Visit website
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <Link
              to={`/projects/${project.id}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-black px-4 py-3 text-sm font-semibold whitespace-nowrap text-black transition-colors duration-300 hover:bg-black hover:text-white"
            >
              Project details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-darkgrey hover:text-funpink inline-flex w-fit items-center gap-1 text-sm font-semibold underline-offset-4 transition-colors duration-300 hover:underline"
          >
            Read README
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
