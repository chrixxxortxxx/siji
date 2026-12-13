import { CertWall } from '../components/CertWall';
import { certifications } from '../data/certifications';

export function Certifications() {
  return (
    <main className="wrap certs-page">
      <h1 className="mono page-title">certifications</h1>
      <p className="muted page-intro">
        Courses, trainings and school events I've completed, grouped by who issued them. Click a card to view the
        certificate; the Udemy and CodeChum ones can also be verified at the source.
      </p>
      <CertWall certs={certifications} grouped />
    </main>
  );
}
