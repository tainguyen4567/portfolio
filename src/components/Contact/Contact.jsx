import { Check, Code2, Copy, ExternalLink } from 'lucide-react';

export default function Contact({ copied, onCopyEmail, t }) {
  return (
    <footer className="section wrap" id="lien-he">
      <div className="contact-card">
        <div className="open-stamp" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="open-work-circle" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0" /></defs><circle cx="50" cy="50" r="46" /><text textLength="232" lengthAdjust="spacing"><textPath href="#open-work-circle" startOffset="0%">{t.contact.stamp}</textPath></text></svg></div>
        <img className="contact-photo" src="/profile.jpg" alt="Nguyễn Tấn Tài" />
        <div className="contact-content">
          <div className="contact-copy">
            <span className="eyebrow">{t.contact.eyebrow}</span>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.intro}</p>
          </div>
          <div className="contact-details">
            <div className="email-row">
              <a className="contact-email" href="mailto:tantainguyen5342@gmail.com">tantainguyen5342@gmail.com</a>
              <button className="copy-email-button" onClick={onCopyEmail} aria-label={copied ? t.contact.copied : t.contact.copy} title={copied ? t.contact.copied : t.contact.copy}>
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </div>
            <div className="contact-links">
              <a href="https://github.com/tainguyen4567" target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a>
              <a href="https://gitlab.com/tainguyen4567" target="_blank" rel="noreferrer"><Code2 size={16} /> GitLab</a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><ExternalLink size={16} /> LinkedIn</a>
              <a href="tel:0772141046">0772 141 046</a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-note"><span className="footer-brand"><img src="/logo-ntt-geometric.png" alt="" />© 2026 Nguyễn Tấn Tài</span><a href="#top">{t.contact.back} ↑</a></div>
    </footer>
  );
}
