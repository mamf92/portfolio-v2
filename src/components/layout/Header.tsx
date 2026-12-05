import { useEffect, useState } from 'react';
import {
  BriefcaseBusiness,
  CodeXml,
  FlaskConical,
  Mail,
  PenLine,
  Star,
  UserRound,
} from '../icons.tsx';
import { liveSections } from '../../data/content.ts';

const allNavigationItems = [
  { href: '#about', label: 'About me', icon: UserRound },
  { href: '#experience', label: 'Experience', icon: BriefcaseBusiness },
  { href: '#featured', label: 'Featured project', icon: Star },
  { href: '#projects', label: 'More projects', icon: CodeXml },
  { href: '#writing', label: 'Writing', icon: PenLine },
  { href: '#lab', label: 'UI lab', icon: FlaskConical },
  { href: '#contact', label: 'Contact me', icon: Mail },
];

const navigationItems = allNavigationItems.filter(
  ({ href }) =>
    (href !== '#writing' || liveSections.writing) &&
    (href !== '#lab' || liveSections.lab)
);

export default function Header() {
  const [activeSection, setActiveSection] = useState('#about');
  // Off the home page, the section links need to go back to it first.
  const onHome = window.location.pathname === '/';

  useEffect(() => {
    const observers = navigationItems.map(({ href }) => {
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return null;

      // A section counts as current while it crosses the middle of the
      // viewport. A plain 50% threshold never fires for sections taller than
      // two screens, which happens on mobile.
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(href);
        },
        { rootMargin: '-50% 0px -50% 0px' }
      );

      observer.observe(el);
      return observer;
    });

    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  return (
    <header className="fixed top-0 right-0 z-40 flex h-dvh w-16 flex-col items-center overflow-y-auto border-l border-black bg-white px-2 py-6 shadow-[0_0_24px_rgba(0,0,0,0.08)] sm:w-20 2xl:w-48 [@media(max-height:520px)]:py-3">
      <a
        href={onHome ? '#' : '/'}
        className="flex w-full items-center justify-center"
        aria-label="Go to the top of the page."
      >
        <img
          src="/logo/mf-logo.webp"
          alt="MF logo"
          className="h-10 w-10 object-contain transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 [@media(max-height:520px)]:h-10 [@media(max-height:520px)]:w-10"
        />
      </a>

      <nav
        className="mt-8 flex flex-1 flex-col items-center justify-center gap-4 [@media(max-height:520px)]:mt-3 [@media(max-height:520px)]:gap-1"
        aria-label="Main navigation"
      >
        {navigationItems.map(({ href, label, icon: Icon }) => {
          const isActive = onHome && href === activeSection;

          return (
            <a
              key={href}
              href={onHome ? href : `/${href}`}
              onClick={() => setActiveSection(href)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={`group hover:text-funpink flex items-center justify-center gap-3 transition-colors duration-300 2xl:w-36 2xl:justify-start ${
                isActive ? 'text-funpink' : 'text-black'
              }`}
            >
              <Icon
                className={`h-8 w-8 shrink-0 transition-transform duration-300 hover:scale-110 ${
                  isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'
                }`}
                aria-hidden="true"
              />
              <span className="sr-only text-sm font-semibold 2xl:not-sr-only">
                {label}
              </span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
