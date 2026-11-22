import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import TechIcon from '../BrandIcons/TechIcon';

export default function CommandPalette({ open, query, onQueryChange, items, onOpen, onClose, onSelect, projectTags, t }) {
  return (
    <>
      <button className="floating-search" onClick={onOpen}><Search size={15} /> {t.palette.label}</button>
      <AnimatePresence>
        {open && (
          <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(false); }}>
            <motion.section className="command-palette" role="dialog" aria-modal="true" aria-label={t.palette.label} initial={{ opacity: 0, y: -12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} transition={{ duration: .2 }}>
              <div className="palette-input"><Search size={19} /><input autoFocus value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder={t.palette.placeholder} /><kbd>ESC</kbd></div>
              <div className="palette-results">
                {items.map(([label, id]) => <motion.button whileHover={{ x: 3 }} key={`${label}-${id}`} onClick={() => onSelect(id, projectTags.includes(label) ? label : null)}><span>{projectTags.includes(label) && <TechIcon name={label} size={15} />}{label}</span><ChevronDown size={15} /></motion.button>)}
                {items.length === 0 && <p>{t.palette.empty}</p>}
              </div>
              <div className="palette-footer"><span>{t.palette.footer}</span><span><kbd>Ctrl</kbd> <kbd>K</kbd></span></div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
