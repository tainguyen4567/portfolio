import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BriefcaseBusiness,
  CalendarCheck2,
  Check,
  Copy,
  ExternalLink,
  Heart,
  LayoutDashboard,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, GitLabIcon } from '../BrandIcons';
import { resumeConfig } from '../../portfolioConfig';
import './Contact.scss';

const contactMethods = [
  {
    Icon: Mail,
    label: 'Email',
    value: 'tantainguyen5342@gmail.com',
    href: 'mailto:tantainguyen5342@gmail.com',
    copyable: true,
  },
  {
    Icon: Phone,
    label: 'Phone',
    value: '0772 141 046',
    href: 'tel:0772141046',
    copyable: true,
  },
  {
    Icon: MapPin,
    label: 'Location',
    value: 'Can Tho / Vinh Long, Vietnam',
    href: null,
    copyable: false,
  },
];

const preferences = [
  {
    Icon: BriefcaseBusiness,
    label: 'Target Position',
    value: 'Software Engineer / Backend Developer',
  },
  {
    Icon: LayoutDashboard,
    label: 'Engagement Type',
    value: 'Full-Time / On-site or Hybrid',
  },
  {
    Icon: CalendarCheck2,
    label: 'Current Status',
    value: 'Immediate Availability',
  },
];

const Contact = () => {
  const [copiedKey, setCopiedKey] = useState(null);
  const [emailStatus, setEmailStatus] = useState(false);

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  const handleDirectEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('tantainguyen5342@gmail.com');
    setEmailStatus(true);
    setTimeout(() => setEmailStatus(false), 3500);

    // Open Web Gmail composer in new tab directly
    window.open(
      'https://mail.google.com/mail/?view=cm&fs=1&to=tantainguyen5342@gmail.com',
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <footer id="contact" className="contact-footer-section">
      <div className="contact-container">
        {/* Top Contact Row */}
        <div className="contact-main-grid">
          {/* Left Column: Heading & Messaging */}
          <motion.div
            className="contact-info-col"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-subtitle">Get In Touch</span>
            <h2 className="contact-headline">
              Let's Build Something <br />
              <span className="text-gradient-crimson">Extraordinary.</span>
            </h2>

            <p className="contact-intro">
              I am actively seeking software engineering and full-stack/backend development opportunities.
              Whether you have a technical question or an open position, feel free to reach out.
            </p>

            {/* Quick Contact Cards */}
            <div className="contact-items-list">
              {contactMethods.map((item) => (
                <div key={item.label} className="contact-item-box glass-panel hover-glow-primary">
                  <div className="item-icon-wrap">
                    <item.Icon size={18} />
                  </div>
                  <div className="item-details">
                    <span className="item-label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="item-value-link">
                        {item.value}
                      </a>
                    ) : (
                      <span className="item-value">{item.value}</span>
                    )}
                  </div>
                  {item.copyable && (
                    <button
                      className="copy-btn"
                      onClick={() => handleCopy(item.value, item.label)}
                      title={`Copy ${item.label}`}
                    >
                      {copiedKey === item.label ? (
                        <Check size={16} className="copied-icon" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Career Preferences & Quick Email CTA */}
          <motion.div
            className="career-prefs-col"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="prefs-card glass-panel">
              <h3 className="prefs-title">Work Preferences</h3>
              <div className="prefs-list">
                {preferences.map(({ Icon, label, value }) => (
                  <div key={label} className="pref-item">
                    <div className="pref-icon">
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="pref-label">{label}</div>
                      <div className="pref-value">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="direct-cta-box">
                <button
                  type="button"
                  onClick={handleDirectEmail}
                  className="btn-send-email glow-primary hover-glow-primary"
                >
                  {emailStatus ? <Check size={16} /> : <Send size={16} />}
                  <span>{emailStatus ? 'Copied & Opening Gmail...' : 'Send Direct Email'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Big Watermark Logo & Bottom Navigation */}
        <div className="footer-bottom-bar">
          <div className="footer-logo-row">
            <div className="footer-brand-logo-wrap">
              <img
                src="/logo-no-background.png"
                alt="TNT Logo"
                className="footer-brand-logo-img"
              />
              <span className="footer-brand-name">Nguyễn Tấn Tài</span>
            </div>
            <div className="social-links-row">
              <a
                href="https://github.com/tainguyen4567"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <GitHubIcon className="w-5 h-5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://gitlab.com/tainguyen4567"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <GitLabIcon className="w-5 h-5" />
                <span>GitLab</span>
              </a>
              <a
                href="mailto:tantainguyen5342@gmail.com"
                className="social-link"
              >
                <Mail size={18} />
                <span>Email</span>
              </a>
              {resumeConfig.isAvailable && (
                <a
                  href={resumeConfig.href}
                  download={resumeConfig.downloadName}
                  className="social-link"
                >
                  <ExternalLink size={16} />
                  <span>Resume</span>
                </a>
              )}
            </div>
          </div>

          <div className="footer-copyright-row">
            <p className="copyright-text">
              © {new Date().getFullYear()} Nguyễn Tấn Tài. Crafted with React, SCSS & Three.js.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
