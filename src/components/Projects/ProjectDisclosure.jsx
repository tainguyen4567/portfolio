import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import TechIcon from '../BrandIcons/TechIcon';

export default function ProjectDisclosure({ title, meta, tags, description, details, links, mark = 'F', iconSize = 12 }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className={`disclosure spotlight-card ${expanded ? 'expanded' : ''}`}>
      <button className="disclosure-trigger" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
        <span className="disclosure-mark">{mark}</span>
        <span className="disclosure-main">
          <strong>{title}</strong><span className="disclosure-meta">{meta}</span>
          <span className="mini-tags">{tags.map((tag) => <span key={tag}><TechIcon name={tag} size={iconSize} />{tag}</span>)}</span>
        </span>
        <span className="disclosure-plus" aria-hidden="true">{expanded ? <X size={19} /> : '+'}</span>
      </button>
      <AnimatePresence initial={false}>
        {expanded && <motion.div className="disclosure-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .32, ease: [0.22, 1, .36, 1] }}>
          <div className="disclosure-inner"><p>{description}</p><ul>{details.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="disclosure-links">{links?.map((link) => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={15} /></a>)}</div>
          </div>
        </motion.div>}
      </AnimatePresence>
    </article>
  );
}
