import Disclosure from '../Projects/ProjectDisclosure';

export default function Experience({ t }) {
  const roles = [{ title:t.experience.titleRole, meta:t.experience.meta, tags:['React','TypeScript','Redux Toolkit','Java','Spring Boot'], description:t.experience.description, details:t.experience.details }];
  return <section className="section wrap" id="kinh-nghiem">
    <div className="section-heading"><div><span className="eyebrow">{t.experience.eyebrow}</span><h2>{t.experience.title}</h2><p>{t.experience.intro}</p></div></div>
    <div className="disclosure-list">{roles.map((role,index)=><Disclosure key={role.title} {...role} mark={String(index+1)} iconSize={17}/>)}</div>
  </section>;
}
