import { Navigate, Route, Routes } from 'react-router';
import Home from './components/pages/Home.tsx';
import ProjectDetails from './components/pages/ProjectDetails.tsx';
import ContentIndex from './components/pages/ContentIndex.tsx';
import ContentEntry from './components/pages/ContentEntry.tsx';
import { liveSections } from './data/content.ts';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/:id" element={<ProjectDetails />} />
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
