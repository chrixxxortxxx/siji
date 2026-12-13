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
import { Admin } from './pages/Admin';
import { Consulting } from './pages/Consulting';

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
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {pathname === '/' && <Footer />}
    </div>
  );
}
