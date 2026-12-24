import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import Home from './components/pages/Home.tsx';
import ProjectDetails from './components/pages/ProjectDetails.tsx';
import ContentIndex from './components/pages/ContentIndex.tsx';
import ContentEntry from './components/pages/ContentEntry.tsx';
import { liveSections } from './data/content.ts';

// A private birthday game, kept out of the main bundle.
const MagdaPage = lazy(() => import('./magda/MagdaPage.tsx'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/:id" element={<ProjectDetails />} />
      <Route
        path="/magda"
        element={
          <Suspense
            fallback={
              <div className="min-h-dvh bg-[#0f1d36]" aria-busy="true" />
            }
          >
            <MagdaPage />
          </Suspense>
        }
      />
      {liveSections.writing && (
        <>
          <Route path="/writing" element={<ContentIndex kind="writing" />} />
          <Route
            path="/writing/:slug"
            element={<ContentEntry kind="writing" />}
          />
        </>
      )}
      {liveSections.lab && (
        <>
          <Route path="/lab" element={<ContentIndex kind="lab" />} />
          <Route path="/lab/:slug" element={<ContentEntry kind="lab" />} />
        </>
      )}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
