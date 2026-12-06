import { FaGithub, FaLinkedin, Mail } from '../icons.tsx';
import { Link } from 'react-router';
import { projects } from '../../data/projects.ts';
import { liveSections } from '../../data/content.ts';

const allSectionLinks = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#featured', label: 'Featured project' },
  { href: '/writing', label: 'Writing' },
  { href: '/lab', label: 'UI lab' },
  { href: '/#contact', label: 'Contact info' },
];

const sectionLinks = allSectionLinks.filter(
  ({ href }) =>
    (href !== '/writing' || liveSections.writing) &&
    (href !== '/lab' || liveSections.lab)
);

const footerLinkClass =
  'text-sm text-white no-underline transition-colors duration-300 hover:underline hover:decoration-white';

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-4 pt-4 pb-6 min-[1920px]:max-w-[90rem] 2xl:max-w-7xl">
      <div className="rounded-md bg-black text-white">
        <div className="grid gap-10 px-6 py-10 sm:px-10 lg:grid-cols-2 lg:gap-8 lg:px-16 lg:py-12">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <img
                src="/logo/mf-logo.webp"
                alt="MF logo"
                className="h-12 w-12 rounded-full object-contain"
              />
              <div>
                <p className="text-lg font-semibold text-white">
                  Martin Fischer
                </p>
                <p className="text-sm text-white/60">Frontend Developer</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold text-white md:text-xl">
                Get in touch
              </h3>
              <div className="flex flex-nowrap gap-8 pt-2">
                <a
                  href="https://www.linkedin.com/in/mamf92/"
                  aria-label="Go to my LinkedIn page."
                  className="hover:text-funpink text-white transition-colors"
                >
                  <FaLinkedin className="h-8 w-8" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/mamf92"
                  aria-label="Go to my GitHub page."
                  className="hover:text-funpink text-white transition-colors"
                >
                  <FaGithub className="h-8 w-8" aria-hidden="true" />
                </a>
                <a
                  href="mailto:mamfischer@proton.me"
                  aria-label="Send me an email."
                  className="hover:text-funpink text-white transition-colors"
                >
                  <Mail className="h-8 w-8" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16 lg:justify-end">
            <div className="flex flex-col gap-3 sm:gap-2">
              <h3 className="sr-only">Navigate to</h3>
              <a
                href="/#about"
                className="text-sm font-semibold text-white no-underline transition-colors duration-300 hover:underline hover:decoration-white"
              >
                Top of page
              </a>
              {sectionLinks.map(({ href, label }) =>
                href.startsWith('/#') ? (
                  <a key={href} href={href} className={footerLinkClass}>
                    {label}
                  </a>
                ) : (
                  <Link key={href} to={href} className={footerLinkClass}>
                    {label}
                  </Link>
                )
              )}
            </div>
            <div className="flex flex-col gap-3 sm:gap-2">
              <h3 className="sr-only">Projects</h3>
              <a
                href="/#projects"
                className="text-sm font-semibold text-white no-underline transition-colors duration-300 hover:underline hover:decoration-white"
              >
                Projects
              </a>
              {projects.slice(0, 3).map((project) => (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="text-sm text-white no-underline transition-colors duration-300 hover:underline hover:decoration-white"
                >
                  {project.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/30 px-6 py-6 sm:px-10 lg:px-16">
          <p className="text-center text-xs leading-6 text-balance text-white/70 sm:text-sm">
            I built this site with React, TypeScript, Tailwind CSS and Vite. It
            is tested with Vitest and Playwright on every pull request, and the
            code is{' '}
            <a
              href="https://github.com/mamf92/portfolio-v2"
              target="_blank"
              rel="noreferrer"
              className="hover:text-funpink text-white underline underline-offset-4"
            >
              on GitHub
            </a>
            .
          </p>
          <p className="mt-2 text-center text-xs text-white sm:text-sm">
            © {new Date().getFullYear()} Martin Fischer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
