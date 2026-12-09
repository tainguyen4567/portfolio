import Disclosure from '../Projects/ProjectDisclosure';
import { defaultSiteData } from '../../data/defaultPortfolioData';

export default function Experience({ t, language = 'en', experienceData = defaultSiteData.experience, sectionMeta }) {
  const rawRoles = experienceData?.roles?.length ? experienceData.roles : defaultSiteData.experience.roles;
  const eyebrow = sectionMeta?.eyebrow?.[language] || t.experience.eyebrow;
  const title = sectionMeta?.title?.[language] || t.experience.title;
  const intro = sectionMeta?.intro?.[language] || t.experience.intro;
  const roles = rawRoles.map((role) => ({
    id: role.id || role.title?.[language] || role.title?.en,
    title: role.title?.[language] || role.title?.en || t.experience.titleRole,
    meta: role.meta?.[language] || role.meta?.en || t.experience.meta,
    tags: role.tags || [],
    description: role.description?.[language] || role.description?.en || t.experience.description,
    details: role.details?.[language] || role.details?.en || t.experience.details,
  }));

  return (
    <section className="section wrap" id="kinh-nghiem">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>
      </div>
      <div className="disclosure-list">
        {roles.map((role, index) => (
          <Disclosure key={role.id || index} {...role} mark={String(index + 1)} iconSize={17} />
        ))}
      </div>
    </section>
  );
}
