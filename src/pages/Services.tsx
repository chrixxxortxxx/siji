import { Icon } from '../components/Icon';
import { InquiryForm } from '../components/InquiryForm';
import { services, servicesIntro, servicesMore, servicesWhere } from '../data/services';

export function Services() {
  return (
    <main className="wrap services-page">
      <h1 className="mono page-title">services</h1>
      <p className="muted page-intro">
        {servicesIntro}
        <span className="svc-where">{servicesWhere}</span>
      </p>

      <ul className="svc-grid">
        {services.map((s, i) => (
          <li key={s.title} className="svc rv" style={{ animationDelay: `${i * 0.05}s` }}>
            <span className="svc-dots" aria-hidden="true" />
            <Icon name={s.icon} size={112} strokeWidth={1.25} className="icon svc-bg" />
            <div className="svc-body">
              <div className="svc-head">
                <h2 className="svc-title">{s.title}</h2>
                <span className="mono svc-price">{s.price ?? 'Ask for a quote'}</span>
              </div>
              <p className="svc-sum">{s.summary}</p>
              <ul className="svc-points">
                {s.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={13} /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <p className="svc-more rv">{servicesMore}</p>

      <InquiryForm />
    </main>
  );
}
