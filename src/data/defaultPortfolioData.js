import projectList from './projects';
import { translations } from './translations';
import { resumeConfig } from '../portfolioConfig';

const featuredOrder = ['MeGo', 'MovieTheater', 'MeBike', 'Co-Fitness'];

const toSlug = (value) => value
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

export const defaultTheme = {
  defaultMode: 'light',
  defaultLanguage: 'en',
  showAurora: true,
  showDotGrid: true,
  showClickSpark: true,
  light: {
    bg: '#f7f5f2',
    card: '#ffffff',
    ink: '#211f2e',
    muted: '#6e6977',
    line: '#e4e0da',
    accent: '#5b4fe8',
    accentDark: '#483bd0',
    lilac: '#e8e4fb',
    lilacInk: '#4f43d6',
    soft: '#f0eef9',
  },
  dark: {
    bg: '#17151f',
    card: '#201d2b',
    ink: '#eeebf5',
    muted: '#aaa4b6',
    line: '#393446',
    accent: '#9a90ff',
    accentDark: '#766be5',
    lilac: '#2d2845',
    lilacInk: '#c9c1ff',
    soft: '#262238',
  },
};

export const defaultProjects = [...projectList]
  .sort((a, b) => {
    const rank = (project) => {
      const idx = featuredOrder.indexOf(project.name);
      return idx === -1 ? featuredOrder.length : idx;
    };
    return rank(a) - rank(b);
  })
  .map((project, index) => {
    const enContent = translations.en.projectsContent[project.name] || {};
    const viContent = translations.vi.projectsContent[project.name] || {};
    return {
      id: `local-${toSlug(project.name)}`,
      slug: toSlug(project.name),
      sort_order: index,
      is_visible: true,
      name: project.name,
      mark: project.mark,
      tags: [...project.tags],
      url: project.url || '',
      sources: (project.sources || []).map(([label, href]) => ({ label, href })),
      meta_vi: viContent.meta || project.meta || '',
      meta_en: enContent.meta || project.meta || '',
      description_vi: viContent.description || project.description || '',
      description_en: enContent.description || project.description || '',
      details_vi: [...(viContent.details || project.details || [])],
      details_en: [...(enContent.details || project.details || [])],
    };
  });

export const defaultSiteData = {
  theme: defaultTheme,
  branding: {
    siteTitle: 'Nguyễn Tấn Tài — Fresher Full-stack Developer',
    logoUrl: '/logo-ntt-tech.png',
    footerLogoUrl: '/logo-ntt-geometric.png',
    footerCopyright: '© 2026 Nguyễn Tấn Tài',
  },
  identityCard: {
    lanyardText: 'Tài · Full-stack',
    photoUrl: '/profile-new.jpg',
    name: 'Nguyễn Tấn Tài',
    role: 'FULL-STACK DEVELOPER',
  },
  sections: {
    projects: {
      visible: true,
      navLabel: { en: translations.en.nav[0], vi: translations.vi.nav[0] },
      eyebrow: { en: translations.en.projects.eyebrow, vi: translations.vi.projects.eyebrow },
      title: { en: translations.en.projects.title, vi: translations.vi.projects.title },
      intro: { en: translations.en.projects.intro, vi: translations.vi.projects.intro },
    },
    experience: {
      visible: true,
      navLabel: { en: translations.en.nav[1], vi: translations.vi.nav[1] },
      eyebrow: { en: translations.en.experience.eyebrow, vi: translations.vi.experience.eyebrow },
      title: { en: translations.en.experience.title, vi: translations.vi.experience.title },
      intro: { en: translations.en.experience.intro, vi: translations.vi.experience.intro },
    },
    skills: {
      visible: true,
      navLabel: { en: translations.en.nav[2], vi: translations.vi.nav[2] },
      eyebrow: { en: translations.en.skills.eyebrow, vi: translations.vi.skills.eyebrow },
      title: { en: translations.en.skills.title, vi: translations.vi.skills.title },
      intro: { en: translations.en.skills.intro, vi: translations.vi.skills.intro },
    },
    about: {
      visible: true,
      navLabel: { en: translations.en.nav[3], vi: translations.vi.nav[3] },
      eyebrow: { en: translations.en.about.eyebrow, vi: translations.vi.about.eyebrow },
      title: { en: translations.en.about.title, vi: translations.vi.about.title },
    },
    contact: {
      visible: true,
      navLabel: { en: translations.en.nav[4], vi: translations.vi.nav[4] },
    },
  },
  hero: {
    name: 'Nguyễn Tấn Tài',
    status: {
      en: translations.en.hero.status,
      vi: translations.vi.hero.status,
    },
    intro: {
      en: translations.en.hero.intro,
      vi: translations.vi.hero.intro,
    },
    ctaLabel: {
      en: translations.en.hero.cta,
      vi: translations.vi.hero.cta,
    },
    stats: [
      { value: '4', suffix: '', label: { en: translations.en.hero.stats[0], vi: translations.vi.hero.stats[0] } },
      { value: '5', suffix: '', label: { en: translations.en.hero.stats[1], vi: translations.vi.hero.stats[1] } },
      { value: '3.0', suffix: '/4.0', label: { en: translations.en.hero.stats[2], vi: translations.vi.hero.stats[2] } },
    ],
    marqueeTech: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Spring Boot', 'GitLab', 'Postman', 'Swagger', 'Vercel', 'Render', 'Cloudinary'],
  },
  experience: {
    roles: [
      {
        id: 'ojt-fpt',
        title: { en: translations.en.experience.titleRole, vi: translations.vi.experience.titleRole },
        meta: { en: translations.en.experience.meta, vi: translations.vi.experience.meta },
        tags: ['React', 'TypeScript', 'Redux Toolkit', 'Java', 'Spring Boot'],
        description: { en: translations.en.experience.description, vi: translations.vi.experience.description },
        details: { en: [...translations.en.experience.details], vi: [...translations.vi.experience.details] },
      },
    ],
  },
  skills: [
    {
      id: 'languages',
      title: { en: translations.en.skills.groups[0], vi: translations.vi.skills.groups[0] },
      tone: 'purple',
      wide: false,
      tags: ['JavaScript (ES6+)', 'TypeScript', 'Java'],
    },
    {
      id: 'backend',
      title: { en: translations.en.skills.groups[1], vi: translations.vi.skills.groups[1] },
      tone: '',
      wide: true,
      tags: ['Node.js', 'Express.js (Core)', 'Spring Boot', 'RESTful APIs', 'Socket.IO', 'JWT', 'MVC'],
    },
    {
      id: 'frontend',
      title: { en: translations.en.skills.groups[2], vi: translations.vi.skills.groups[2] },
      tone: 'lilac',
      wide: false,
      tags: ['React.js', 'Vite', 'React Router', 'HTML5/CSS3'],
    },
    {
      id: 'databases',
      title: { en: translations.en.skills.groups[3], vi: translations.vi.skills.groups[3] },
      tone: '',
      wide: false,
      tags: ['MySQL', 'MongoDB (Mongoose)', 'PostgreSQL', 'JPA/Hibernate'],
    },
    {
      id: 'tools-cloud',
      title: { en: translations.en.skills.groups[4], vi: translations.vi.skills.groups[4] },
      tone: 'dark',
      wide: false,
      tags: ['Git (GitHub/GitLab)', 'Postman', 'Swagger', 'Jira', 'Vercel', 'Render', 'Cloudflare', 'Cloudinary'],
    },
  ],
  about: {
    summary: { en: translations.en.about.summary, vi: translations.vi.about.summary },
    rows: translations.vi.about.labels.map((viLabel, index) => ({
      label: { en: translations.en.about.labels[index], vi: viLabel },
      value: { en: translations.en.about.values[index], vi: translations.vi.about.values[index] },
    })),
    certifications: [
      {
        key: 'graduation',
        name: { en: translations.en.about.graduation, vi: translations.vi.about.graduation },
        issuer: 'FPT University',
        href: 'https://drive.google.com/file/d/1PNMq7eLVjiXnJq-XspMoLua1XLqb-nr8/view',
      },
      {
        key: 'Software Development Lifecycle',
        name: { en: 'Software Development Lifecycle', vi: 'Software Development Lifecycle' },
        issuer: 'Coursera',
        href: 'https://coursera.org/share/fce5563a8f5c17ae3843406bdc04449a',
      },
      {
        key: 'User Experience Research and Design',
        name: { en: 'User Experience Research and Design', vi: 'User Experience Research and Design' },
        issuer: 'Coursera',
        href: 'https://coursera.org/share/1c30f3a3cfe0df098adbe87d55cac2e1',
      },
      {
        key: 'Project Management Principles and Practices',
        name: { en: 'Project Management Principles and Practices', vi: 'Project Management Principles and Practices' },
        issuer: 'Coursera',
        href: 'https://coursera.org/share/3e5a6565e95cd3eed1c4cc9c031bae55',
      },
      {
        key: 'AI Practical Training',
        name: { en: 'AI Practical Training', vi: 'AI Practical Training' },
        issuer: 'FPT University',
        href: 'https://drive.google.com/file/d/1O6k25DFt36XafOyOUCA6iXcrun5bGa5q/view',
      },
    ],
    location: { en: translations.en.about.location, vi: translations.vi.about.location },
    locationNote: { en: translations.en.about.locationNote, vi: translations.vi.about.locationNote },
    locationDesc: { en: translations.en.about.locationDesc, vi: translations.vi.about.locationDesc },
  },
  contact: {
    photoUrl: '/profile.jpg',
    email: 'tantainguyen5342@gmail.com',
    phone: '0772 141 046',
    github: 'https://github.com/tainguyen4567',
    gitlab: 'https://gitlab.com/tainguyen4567',
    linkedin: 'https://www.linkedin.com',
    eyebrow: { en: translations.en.contact.eyebrow, vi: translations.vi.contact.eyebrow },
    title: { en: translations.en.contact.title, vi: translations.vi.contact.title },
    intro: { en: translations.en.contact.intro, vi: translations.vi.contact.intro },
    stamp: { en: translations.en.contact.stamp, vi: translations.vi.contact.stamp },
  },
  resume: {
    isAvailable: resumeConfig.isAvailable,
    href: resumeConfig.href,
    downloadName: resumeConfig.downloadName,
  },
  customSections: [],
};

export const createProjectSlug = toSlug;
