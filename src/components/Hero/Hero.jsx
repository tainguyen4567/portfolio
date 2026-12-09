import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import Magnet from '../Magnet';
import IdentityCard from './IdentityCard';
import TechIcon from '../BrandIcons/TechIcon';
import { defaultSiteData } from '../../data/defaultPortfolioData';

const statTones = ['stat-purple', 'stat-dark', 'stat-lilac'];

export default function Hero({
  t,
  language,
  heroData = defaultSiteData.hero,
  resume = defaultSiteData.resume,
  identityData = defaultSiteData.identityCard,
  showAurora = true,
}) {
  const statusText = heroData?.status?.[language] || t.hero.status;
  const introText = heroData?.intro?.[language] || t.hero.intro;
  const ctaText = heroData?.ctaLabel?.[language] || t.hero.cta;
  const heroName = heroData?.name || 'Nguyễn Tấn Tài';
  const stats = heroData?.stats?.length ? heroData.stats : defaultSiteData.hero.stats;
  const marqueeTech = heroData?.marqueeTech?.length ? heroData.marqueeTech : defaultSiteData.hero.marqueeTech;

  return (
    <>
      <section className="hero wrap" id="top">
        {showAurora ? <div className="hero-aurora" aria-hidden="true"><span /><span /><span /></div> : null}
        <div className="hero-left">
          <motion.div className="hero-intro tile" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease: [0.22, 1, .36, 1] }}>
            <span className="availability"><i /> {statusText}</span>
            <h1 className="name-gradient">{heroName}</h1>
            <p>{introText}</p>
            <div className="hero-cta-row">
              <Magnet wrapperClassName="cta-magnet" padding={64} magnetStrength={3} maxOffset={8} tilt={2} scale={1.035}>
                <a className="button-primary" href="#du-an">{ctaText} <ArrowDown size={16} /></a>
              </Magnet>
              {resume?.isAvailable && resume?.href ? (
                <a
                  className="button-secondary"
                  href={resume.href}
                  target="_blank"
                  rel="noreferrer"
                  download={resume.downloadName || undefined}
                >
                  <Download size={16} /> {language === 'en' ? 'Download resume' : 'Tải CV PDF'}
                </a>
              ) : null}
            </div>
          </motion.div>
          <motion.div className="stats-grid" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .12 }}>
            {stats.map((stat, index) => (
              <article className={`stat-card ${statTones[index % statTones.length]} spotlight-card`} key={`${index}-${stat.value}`}>
                <strong>{stat.value}{stat.suffix ? <small>{stat.suffix}</small> : null}</strong>
                <span>{stat.label?.[language] || t.hero.stats[index] || ''}</span>
              </article>
            ))}
          </motion.div>
        </div>
        <IdentityCard language={language} identityData={identityData} />
      </section>

      <div className="marquee-wrap" aria-label={t.hero.marquee}>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {marqueeTech.map((tag) => <span key={`${copy}-${tag}`}><TechIcon name={tag} size={24} />{tag}<i /></span>)}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
