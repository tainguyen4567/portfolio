import { Fragment } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { defaultSiteData } from '../../data/defaultPortfolioData';

export default function About({ t, language = 'en', aboutData = defaultSiteData.about, sectionMeta }) {
  const eyebrow = sectionMeta?.eyebrow?.[language] || t.about.eyebrow;
  const title = sectionMeta?.title?.[language] || t.about.title;
  const summary = aboutData?.summary?.[language] || t.about.summary;
  const rows = aboutData?.rows?.length ? aboutData.rows : defaultSiteData.about.rows;
  const certifications = aboutData?.certifications?.length ? aboutData.certifications : defaultSiteData.about.certifications;
  const location = aboutData?.location?.[language] || t.about.location;
  const locationNote = aboutData?.locationNote?.[language] || t.about.locationNote;
  const locationDesc = aboutData?.locationDesc?.[language] || t.about.locationDesc;

  return (
    <section className="section wrap" id="gioi-thieu">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
      </div>
      <div className="about-grid">
        <article className="about-summary tile">
          <p>{summary}</p>
          <dl>
            {rows.map((row, index) => (
              <Fragment key={`${row.label?.en || index}`}>
                <dt>{row.label?.[language] || t.about.labels[index] || ''}</dt>
                <dd>{row.value?.[language] || t.about.values[index] || ''}</dd>
              </Fragment>
            ))}
          </dl>
        </article>
        <article className="certificates tile">
          <h3>{t.about.certificates}</h3>
          <ul>
            {certifications.map((cert, index) => (
              <li key={cert.key || index}>
                <a href={cert.href} target="_blank" rel="noreferrer">
                  <strong>{cert.name?.[language] || cert.name?.en || cert.key}</strong>
                  <span className="certificate-issuer">{cert.issuer}<ExternalLink size={16} /></span>
                </a>
              </li>
            ))}
          </ul>
        </article>
      </div>
      <aside className="location-banner">
        <strong>{location} <ArrowRight size={25} /> {locationNote}</strong>
        <p>{locationDesc}</p>
      </aside>
    </section>
  );
}
