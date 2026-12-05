import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import Footer from './Footer.tsx';
import Header from './Header.tsx';

type PageShellProps = {
  title: string;
  children: ReactNode;
};

/** Side nav, skip link and footer shared by every page. */
export default function PageShell({ title, children }: PageShellProps) {
  const { pathname, hash } = useLocation();

  // Client-side navigation keeps the old scroll position, so start every
  // new page at the top. Links to a #section scroll there themselves.
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen w-full pr-16 sm:pr-20 2xl:pr-48">
      <title>{title}</title>
      <a
        href="#main-content"
        className="bg-funpink fixed top-4 left-4 z-50 -translate-y-24 rounded-md px-4 py-3 font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
