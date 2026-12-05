import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { ArrowDown, ArrowRight } from '../icons.tsx';
import AboutCard from '../cards/AboutCard.tsx';
import ContactCard from '../cards/ContactCard.tsx';
import FeaturedProjectCard from '../cards/FeaturedProjectCard.tsx';
import ProjectCard from '../cards/ProjectCard.tsx';
import PageShell from '../layout/PageShell.tsx';
import ContentTeaser from '../content/ContentTeaser.tsx';
import { experiments, liveSections, posts } from '../../data/content.ts';
import {
  about,
  contactProfile,
  experienceSection,
  featuredProjectId,
} from '../../data/featured.ts';
import { getProjectById, projects } from '../../data/projects.ts';

const featuredProject = getProjectById(featuredProjectId);
const otherProjects = projects.filter(
  (project) => project.id !== featuredProjectId
);

const sectionClass =
  'mx-auto flex w-full max-w-5xl scroll-mt-8 flex-col px-4 py-16 md:py-24 2xl:max-w-7xl min-[1920px]:max-w-[90rem]';
const headingClass = 'mb-8 text-3xl font-bold text-black sm:text-4xl';

export default function Home() {
  const { hash } = useLocation();

  // Coming back from a project page to /#projects should land on that
  // section, not the top of the page.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <PageShell title="Portfolio - Martin Fischer">
      <main id="main-content" className="flex flex-col pb-8">
        <section
          id="about"
          className={`${sectionClass} min-h-[85svh] justify-center`}
          aria-labelledby="about-heading"
        >
          <AboutCard
            heading={about.heading}
            description={about.description}
            now={about.now}
          />
        </section>

        <section
          id="experience"
          className={sectionClass}
          aria-labelledby="experience-heading"
        >
          <h2 id="experience-heading" className={headingClass}>
            {experienceSection.title}
          </h2>
          <div className="flex flex-col gap-6">
            <ol className="flex flex-col gap-6" aria-label="Work experience">
              {experienceSection.roles.map((role) => (
                <li
                  key={`${role.company}-${role.title}`}
                  className="border-funpink flex flex-col gap-2 border-l-4 pl-4"
                >
                  <p className="text-grey text-xs font-semibold tracking-widest uppercase">
                    {role.period}
                  </p>
                  <h3 className="text-xl leading-tight font-semibold text-black">
                    {role.title}
                    <span className="text-grey font-normal">
                      {' '}
                      at {role.company}
                    </span>
                  </h3>
                  <p className="text-darkgrey max-w-3xl text-base leading-7">
                    {role.description}
                  </p>
                </li>
              ))}
            </ol>
            <div className="grid gap-6 sm:grid-cols-3">
              {experienceSection.skills.map(({ group, items }) => (
                <div key={group} className="flex flex-col gap-3">
                  <h3 className="text-grey text-xs font-semibold tracking-widest uppercase">
                    {group}
                  </h3>
                  <ul className="flex flex-col gap-1">
                    {items.map((item) => (
                      <li key={item} className="text-base text-black">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="text-darkgrey flex max-w-3xl flex-col gap-4">
              {experienceSection.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href={experienceSection.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-black px-5 py-3 font-semibold text-black transition-colors duration-300 hover:bg-black hover:text-white"
              >
                Check my GitHub
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={experienceSection.cvUrl}
                className="bg-funpink hover:bg-pinkdark inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-semibold text-white transition-colors duration-300"
                download="Martin_Fischer_CV.pdf"
                aria-label="Download my CV in PDF format"
              >
                Download CV
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {featuredProject && (
          <section
            id="featured"
            className={sectionClass}
            aria-labelledby="featured-heading"
          >
            <h2 id="featured-heading" className={headingClass}>
              Featured project
            </h2>
            <FeaturedProjectCard project={featuredProject} />
          </section>
        )}

        <section
          id="projects"
          className={sectionClass}
          aria-labelledby="projects-heading"
        >
          <h2 id="projects-heading" className={headingClass}>
            More projects
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 2xl:grid-cols-4">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index + 1}
              />
            ))}
          </div>
        </section>

        {liveSections.writing && (
          <ContentTeaser
            kind="writing"
            entries={posts}
            className={sectionClass}
            headingClass={headingClass}
          />
        )}

        {liveSections.lab && (
          <ContentTeaser
            kind="lab"
            entries={experiments}
            className={sectionClass}
            headingClass={headingClass}
          />
        )}

        <section
          id="contact"
          className={sectionClass}
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading" className={headingClass}>
            Get in touch
          </h2>
          <ContactCard
            heading={contactProfile.heading}
            description={contactProfile.description}
            imageUrl={contactProfile.imageUrl}
            imageAlt={contactProfile.imageAlt}
            linkedinUrl={contactProfile.linkedinUrl}
            githubUrl={contactProfile.githubUrl}
            email={contactProfile.email}
          />
        </section>
      </main>
    </PageShell>
  );
}
