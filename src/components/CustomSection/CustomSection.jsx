import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CustomSection({ section, language = 'en' }) {
  if (!section || section.isVisible === false) return null;
  const pick = (obj) => (obj && typeof obj === 'object' ? (obj[language] || obj.vi || obj.en || '') : (obj || ''));
  const eyebrow = pick(section.eyebrow);
  const title = pick(section.title);
  const intro = pick(section.intro);
  const items = Array.isArray(section.items) ? section.items : [];
  const layout = section.layout || 'cards';

  return (
    <section className="section wrap" id={section.id || 'custom-section'}>
      {(eyebrow || title || intro) ? (
        <div className="section-heading">
          <div>
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {title ? <h2>{title}</h2> : null}
            {intro ? <p>{intro}</p> : null}
          </div>
        </div>
      ) : null}

      {layout === 'banner' ? (
        items.map((item, idx) => {
          const itemTitle = pick(item.title);
          const itemDesc = pick(item.description);
          const linkLabel = pick(item.linkLabel);
          return (
            <aside className="location-banner" key={item.id || idx} style={{ marginTop: idx ? 16 : 0 }}>
              <strong>{itemTitle}</strong>
              {itemDesc ? <p>{itemDesc}</p> : null}
              {item.linkHref && linkLabel ? (
                <a className="button-secondary" style={{ marginTop: 14 }} href={item.linkHref} target="_blank" rel="noreferrer">
                  {linkLabel} <ArrowUpRight size={15} />
                </a>
              ) : null}
            </aside>
          );
        })
      ) : null}

      {layout === 'list' ? (
        <div className="disclosure-list">
          {items.map((item, idx) => {
            const itemTitle = pick(item.title);
            const subtitle = pick(item.subtitle);
            const itemDesc = pick(item.description);
            const badge = pick(item.badge);
            const linkLabel = pick(item.linkLabel);
            return (
              <article className="disclosure spotlight-card" key={item.id || idx}>
                <div className="disclosure-trigger" style={{ cursor: 'default' }}>
                  <span className="disclosure-mark">{idx + 1}</span>
                  <span className="disclosure-main">
                    <strong>{itemTitle}</strong>
                    {subtitle ? <span className="disclosure-meta">{subtitle}</span> : null}
                    {itemDesc ? <span style={{ display: 'block', marginTop: 8, color: 'var(--muted)' }}>{itemDesc}</span> : null}
                    {(badge || (item.linkHref && linkLabel)) ? (
                      <span className="mini-tags" style={{ marginTop: 10 }}>
                        {badge ? <span>{badge}</span> : null}
                        {item.linkHref && linkLabel ? (
                          <a href={item.linkHref} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600, color: 'var(--accent)' }}>
                            {linkLabel} <ArrowUpRight size={14} />
                          </a>
                        ) : null}
                      </span>
                    ) : null}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {layout === 'cards' ? (
        <div className="skills-grid">
          {items.map((item, idx) => {
            const itemTitle = pick(item.title);
            const subtitle = pick(item.subtitle);
            const itemDesc = pick(item.description);
            const badge = pick(item.badge);
            const linkLabel = pick(item.linkLabel);
            return (
              <motion.article
                key={item.id || idx}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className={`skill-tile spotlight-card ${item.tone || ''} ${item.wide ? 'wide' : ''}`}
              >
                {badge ? <span className="eyebrow" style={{ marginBottom: 8, display: 'inline-block' }}>{badge}</span> : null}
                <h3>{itemTitle}</h3>
                {subtitle ? <p style={{ margin: '0 0 8px', opacity: 0.8, fontSize: '0.9rem', fontWeight: 600 }}>{subtitle}</p> : null}
                {itemDesc ? <p style={{ margin: 0, opacity: 0.88, fontSize: '0.94rem', lineHeight: 1.6 }}>{itemDesc}</p> : null}
                {item.linkHref && linkLabel ? (
                  <div style={{ marginTop: 14 }}>
                    <a
                      href={item.linkHref}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, textDecoration: 'none' }}
                    >
                      {linkLabel} <ArrowUpRight size={15} />
                    </a>
                  </div>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
