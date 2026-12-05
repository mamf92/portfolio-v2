import type { ReactNode } from 'react';
import Footer from './Footer.tsx';
import Header from './Header.tsx';

type PageShellProps = {
  title: string;
  children: ReactNode;
};

/** Side nav, skip link and footer shared by every page. */
export default function PageShell({ title, children }: PageShellProps) {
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
