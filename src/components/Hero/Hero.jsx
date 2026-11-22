import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Magnet from '../Magnet';
import IdentityCard from './IdentityCard';
import TechIcon from '../BrandIcons/TechIcon';

const marqueeTech = ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Spring Boot', 'GitLab', 'Postman', 'Swagger', 'Vercel', 'Render', 'Cloudinary'];

export default function Hero({ t, language }) {
  return (
    <>
      <section className="hero wrap" id="top">
        <div className="hero-aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="hero-left">
          <motion.div className="hero-intro tile" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease: [0.22, 1, .36, 1] }}>
            <span className="availability"><i /> {t.hero.status}</span>
            <h1 className="name-gradient">Nguyễn Tấn Tài</h1>
            <p>{t.hero.intro}</p>
            <Magnet wrapperClassName="cta-magnet" padding={64} magnetStrength={3} maxOffset={8} tilt={2} scale={1.035}>
              <a className="button-primary" href="#du-an">{t.hero.cta} <ArrowDown size={16} /></a>
            </Magnet>
          </motion.div>
          <motion.div className="stats-grid" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .12 }}>
            <article className="stat-card stat-purple spotlight-card"><strong>4</strong><span>{t.hero.stats[0]}</span></article>
            <article className="stat-card stat-dark spotlight-card"><strong>5</strong><span>{t.hero.stats[1]}</span></article>
            <article className="stat-card stat-lilac spotlight-card"><strong>3.0<small>/4.0</small></strong><span>{t.hero.stats[2]}</span></article>
          </motion.div>
        </div>
        <IdentityCard language={language} />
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
