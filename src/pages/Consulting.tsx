import { InquiryForm } from '../components/InquiryForm';
import { ServiceCard } from '../components/ServiceCard';
import { consultingIntro, consultingMore, consultingWhere } from '../data/consulting';
import { usePublishedServices } from '../lib/consulting';

export function Consulting() {
  const services = usePublishedServices();

  return (
    <main className="wrap services-page">
      <h1 className="mono page-title">consulting</h1>
      <p className="muted page-intro">
        {consultingIntro}
        <span className="svc-where">{consultingWhere}</span>
      </p>

      {services === null ? (
        <ul className="svc-grid" aria-busy="true" aria-label="Loading services">
          {[0, 1, 2, 3].map((i) => (
            <li key={i} className="svc svc-skel" />
          ))}
        </ul>
      ) : (
        <ul className="svc-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.id || s.title} service={s} className="rv" style={{ animationDelay: `${i * 0.05}s` }} />
          ))}
        </ul>
      )}

      <p className="svc-more rv">{consultingMore}</p>

      <InquiryForm services={(services ?? []).map((s) => s.title)} />
    </main>
  );
}
