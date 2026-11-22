import { Fragment } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

const certifications = [
  ['graduation', 'FPT University', 'https://drive.google.com/file/d/1PNMq7eLVjiXnJq-XspMoLua1XLqb-nr8/view'],
  ['Software Development Lifecycle', 'Coursera', 'https://coursera.org/share/fce5563a8f5c17ae3843406bdc04449a'],
  ['User Experience Research and Design', 'Coursera', 'https://coursera.org/share/1c30f3a3cfe0df098adbe87d55cac2e1'],
  ['Project Management Principles and Practices', 'Coursera', 'https://coursera.org/share/3e5a6565e95cd3eed1c4cc9c031bae55'],
  ['AI Practical Training', 'FPT University', 'https://drive.google.com/file/d/1O6k25DFt36XafOyOUCA6iXcrun5bGa5q/view'],
];

export default function About({ t }) {
  const certificationNames = {
    graduation: t.about.graduation,
    'Software Development Lifecycle': 'Software Development Lifecycle',
    'User Experience Research and Design': 'User Experience Research and Design',
    'Project Management Principles and Practices': 'Project Management Principles and Practices',
    'AI Practical Training': 'AI Practical Training',
  };
  return (
    <section className="section wrap" id="gioi-thieu">
      <div className="section-heading"><div><span className="eyebrow">{t.about.eyebrow}</span><h2>{t.about.title}</h2></div></div>
      <div className="about-grid">
        <article className="about-summary tile">
          <p>{t.about.summary}</p>
          <dl>
            {t.about.labels.map((label, index) => <Fragment key={label}><dt>{label}</dt><dd>{t.about.values[index]}</dd></Fragment>)}
          </dl>
        </article>
        <article className="certificates tile">
          <h3>{t.about.certificates}</h3>
          <ul>{certifications.map(([key, issuer, href]) => <li key={key}><a href={href} target="_blank" rel="noreferrer"><strong>{certificationNames[key] || key}</strong><span className="certificate-issuer">{issuer}<ExternalLink size={16} /></span></a></li>)}</ul>
        </article>
      </div>
      <aside className="location-banner"><strong>{t.about.location} <ArrowRight size={25} /> {t.about.locationNote}</strong><p>{t.about.locationDesc}</p></aside>
    </section>
  );
}
