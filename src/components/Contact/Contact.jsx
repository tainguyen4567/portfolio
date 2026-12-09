import { Check, Code2, Copy, ExternalLink } from 'lucide-react';
import { defaultSiteData } from '../../data/defaultPortfolioData';

export default function Contact({
  copied,
  onCopyEmail,
  t,
  language = 'en',
  contactData = defaultSiteData.contact,
  branding = defaultSiteData.branding,
  showContactCard = true,
}) {
  const email = contactData?.email || 'tantainguyen5342@gmail.com';
  const phone = contactData?.phone || '0772 141 046';
  const github = contactData?.github || '';
  const gitlab = contactData?.gitlab || '';
  const linkedin = contactData?.linkedin || '';
  const photoUrl = contactData?.photoUrl || '/profile.jpg';
  const eyebrow = contactData?.eyebrow?.[language] || t.contact.eyebrow;
  const title = contactData?.title?.[language] || t.contact.title;
  const intro = contactData?.intro?.[language] || t.contact.intro;
  const stamp = contactData?.stamp?.[language] || t.contact.stamp;

  return (
    <footer className="section wrap" id="lien-he">
      {showContactCard ? (
        <div className="contact-card">
          <div className="open-stamp" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs><path id="open-work-circle" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0" /></defs>
              <circle cx="50" cy="50" r="46" />
              <text textLength="232" lengthAdjust="spacing"><textPath href="#open-work-circle" startOffset="0%">{stamp}</textPath></text>
            </svg>
          </div>
          <img className="contact-photo" src={photoUrl} alt="Nguyễn Tấn Tài" />
          <div className="contact-content">
            <div className="contact-copy">
              <span className="eyebrow">{eyebrow}</span>
              <h2>{title}</h2>
              <p>{intro}</p>
            </div>
            <div className="contact-details">
              <div className="email-row">
                <a className="contact-email" href={`mailto:${email}`}>{email}</a>
                <button className="copy-email-button" onClick={() => onCopyEmail(email)} aria-label={copied ? t.contact.copied : t.contact.copy} title={copied ? t.contact.copied : t.contact.copy}>
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
              <div className="contact-links">
                {github ? <a href={github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a> : null}
                {gitlab ? <a href={gitlab} target="_blank" rel="noreferrer"><Code2 size={16} /> GitLab</a> : null}
                {linkedin ? <a href={linkedin} target="_blank" rel="noreferrer"><ExternalLink size={16} /> LinkedIn</a> : null}
                {phone ? <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a> : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
      <div className="footer-note">
        <span className="footer-brand">
          <img src={branding?.footerLogoUrl || '/logo-ntt-geometric.png'} alt="" />
          {branding?.footerCopyright || '© 2026 Nguyễn Tấn Tài'}
        </span>
        <a href="#top">{t.contact.back} ↑</a>
      </div>
    </footer>
  );
}
