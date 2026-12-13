import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollManager } from './components/ScrollManager';
import { Sidebar } from './components/Sidebar';
import { Certifications } from './pages/Certifications';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ProjectDetail } from './pages/ProjectDetail';
import { Projects } from './pages/Projects';
import { Consulting } from './pages/Consulting';

// Only the owner uses /admin, so visitors don't download it with the rest of the site.
const Admin = lazy(() => import('./pages/Admin').then((m) => ({ default: m.Admin })));

export function App() {
  const { pathname } = useLocation();
  return (
    <div className="page">
      <ScrollManager />
      <Sidebar />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/consulting" element={<Consulting />} />
        <Route path="/services" element={<Navigate to="/consulting" replace />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<main className="wrap admin-page" />}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {pathname === '/' && <Footer />}
    </div>
  );
}
