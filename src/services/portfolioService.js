import { ADMIN_EMAIL, isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { createProjectSlug, defaultProjects, defaultSiteData } from '../data/defaultPortfolioData';

const mergeSectionMeta = (defaults, incoming) => ({
  ...defaults,
  ...(incoming || {}),
  navLabel: { ...defaults.navLabel, ...(incoming?.navLabel || {}) },
  eyebrow: defaults.eyebrow ? { ...defaults.eyebrow, ...(incoming?.eyebrow || {}) } : undefined,
  title: defaults.title ? { ...defaults.title, ...(incoming?.title || {}) } : undefined,
  intro: defaults.intro ? { ...defaults.intro, ...(incoming?.intro || {}) } : undefined,
});

const mergeSiteData = (incoming) => {
  if (!incoming || typeof incoming !== 'object') return defaultSiteData;
  return {
    theme: {
      ...defaultSiteData.theme,
      ...(incoming.theme || {}),
      light: { ...defaultSiteData.theme.light, ...(incoming.theme?.light || {}) },
      dark: { ...defaultSiteData.theme.dark, ...(incoming.theme?.dark || {}) },
    },
    branding: { ...defaultSiteData.branding, ...(incoming.branding || {}) },
    identityCard: { ...defaultSiteData.identityCard, ...(incoming.identityCard || {}) },
    sections: {
      projects: mergeSectionMeta(defaultSiteData.sections.projects, incoming.sections?.projects),
      experience: mergeSectionMeta(defaultSiteData.sections.experience, incoming.sections?.experience),
      skills: mergeSectionMeta(defaultSiteData.sections.skills, incoming.sections?.skills),
      about: mergeSectionMeta(defaultSiteData.sections.about, incoming.sections?.about),
      contact: mergeSectionMeta(defaultSiteData.sections.contact, incoming.sections?.contact),
    },
    hero: {
      ...defaultSiteData.hero,
      ...(incoming.hero || {}),
      status: { ...defaultSiteData.hero.status, ...(incoming.hero?.status || {}) },
      intro: { ...defaultSiteData.hero.intro, ...(incoming.hero?.intro || {}) },
      ctaLabel: { ...defaultSiteData.hero.ctaLabel, ...(incoming.hero?.ctaLabel || {}) },
      stats: Array.isArray(incoming.hero?.stats) ? incoming.hero.stats : defaultSiteData.hero.stats,
      marqueeTech: Array.isArray(incoming.hero?.marqueeTech) ? incoming.hero.marqueeTech : defaultSiteData.hero.marqueeTech,
    },
    experience: {
      ...defaultSiteData.experience,
      ...(incoming.experience || {}),
      roles: Array.isArray(incoming.experience?.roles) ? incoming.experience.roles : defaultSiteData.experience.roles,
    },
    skills: Array.isArray(incoming.skills) ? incoming.skills : defaultSiteData.skills,
    about: {
      ...defaultSiteData.about,
      ...(incoming.about || {}),
      rows: Array.isArray(incoming.about?.rows) ? incoming.about.rows : defaultSiteData.about.rows,
      certifications: Array.isArray(incoming.about?.certifications) ? incoming.about.certifications : defaultSiteData.about.certifications,
    },
    contact: {
      ...defaultSiteData.contact,
      ...(incoming.contact || {}),
      eyebrow: { ...defaultSiteData.contact.eyebrow, ...(incoming.contact?.eyebrow || {}) },
      title: { ...defaultSiteData.contact.title, ...(incoming.contact?.title || {}) },
      intro: { ...defaultSiteData.contact.intro, ...(incoming.contact?.intro || {}) },
      stamp: { ...defaultSiteData.contact.stamp, ...(incoming.contact?.stamp || {}) },
    },
    resume: { ...defaultSiteData.resume, ...(incoming.resume || {}) },
    customSections: Array.isArray(incoming.customSections) ? incoming.customSections : [],
  };
};

const normalizeProject = (row, index = 0) => ({
  id: row.id,
  slug: row.slug || createProjectSlug(row.name || `project-${index}`),
  sort_order: typeof row.sort_order === 'number' ? row.sort_order : index,
  is_visible: row.is_visible !== false,
  name: row.name || '',
  mark: row.mark || (row.name ? row.name[0].toUpperCase() : 'P'),
  tags: Array.isArray(row.tags) ? row.tags : [],
  url: row.url || '',
  sources: Array.isArray(row.sources)
    ? row.sources.map((item) => (Array.isArray(item) ? { label: item[0] || '', href: item[1] || '' } : { label: item.label || '', href: item.href || '' }))
    : [],
  meta_vi: row.meta_vi || '',
  meta_en: row.meta_en || '',
  description_vi: row.description_vi || '',
  description_en: row.description_en || '',
  details_vi: Array.isArray(row.details_vi) ? row.details_vi : [],
  details_en: Array.isArray(row.details_en) ? row.details_en : [],
});

export function isOwnerSession(session) {
  const email = session?.user?.email?.trim().toLowerCase();
  return Boolean(email && email === ADMIN_EMAIL);
}

export async function fetchPortfolioBundle({ includeHidden = false } = {}) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      projects: defaultProjects,
      siteData: defaultSiteData,
      source: 'local',
    };
  }

  try {
    let projectQuery = supabase
      .from('portfolio_projects')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (!includeHidden) {
      projectQuery = projectQuery.eq('is_visible', true);
    }

    const [projectsResult, siteResult] = await Promise.all([
      projectQuery,
      supabase.from('portfolio_site_data').select('data').eq('id', 'main').maybeSingle(),
    ]);

    if (projectsResult.error) throw projectsResult.error;
    if (siteResult.error) throw siteResult.error;

    const remoteProjects = projectsResult.data || [];
    const hasRemoteProjects = remoteProjects.length > 0;
    const hasRemoteSite = Boolean(siteResult.data?.data && Object.keys(siteResult.data.data).length > 0);

    return {
      projects: hasRemoteProjects ? remoteProjects.map(normalizeProject) : defaultProjects,
      siteData: hasRemoteSite ? mergeSiteData(siteResult.data.data) : defaultSiteData,
      hasRemoteProjects,
      hasRemoteSite,
      source: hasRemoteProjects || hasRemoteSite ? 'supabase' : 'local-empty-remote',
    };
  } catch (error) {
    console.warn('[Portfolio] Falling back to local data:', error?.message || error);
    return {
      projects: defaultProjects,
      siteData: defaultSiteData,
      source: 'local-fallback',
      error: error?.message || 'Unable to load Supabase data',
    };
  }
}

export async function seedDefaultsToSupabase() {
  if (!supabase) throw new Error('Supabase chưa được cấu hình (.env).');

  const projectRows = defaultProjects.map((project, index) => ({
    slug: project.slug,
    sort_order: index,
    is_visible: project.is_visible,
    name: project.name,
    mark: project.mark,
    tags: project.tags,
    url: project.url,
    sources: project.sources,
    meta_vi: project.meta_vi,
    meta_en: project.meta_en,
    description_vi: project.description_vi,
    description_en: project.description_en,
    details_vi: project.details_vi,
    details_en: project.details_en,
  }));

  const { error: projectError } = await supabase
    .from('portfolio_projects')
    .upsert(projectRows, { onConflict: 'slug' });

  if (projectError) throw projectError;

  const { error: siteError } = await supabase
    .from('portfolio_site_data')
    .upsert({ id: 'main', data: defaultSiteData, updated_at: new Date().toISOString() }, { onConflict: 'id' });

  if (siteError) throw siteError;
}

export async function saveProject(project) {
  if (!supabase) throw new Error('Supabase chưa được cấu hình (.env).');

  const payload = {
    slug: (project.slug || createProjectSlug(project.name)).trim(),
    sort_order: Number(project.sort_order) || 0,
    is_visible: project.is_visible !== false,
    name: project.name.trim(),
    mark: (project.mark || project.name?.[0] || 'P').trim().slice(0, 2).toUpperCase(),
    tags: project.tags.map((item) => item.trim()).filter(Boolean),
    url: (project.url || '').trim(),
    sources: (project.sources || [])
      .filter((item) => item?.label?.trim() && item?.href?.trim())
      .map((item) => ({ label: item.label.trim(), href: item.href.trim() })),
    meta_vi: (project.meta_vi || '').trim(),
    meta_en: (project.meta_en || '').trim(),
    description_vi: (project.description_vi || '').trim(),
    description_en: (project.description_en || '').trim(),
    details_vi: (project.details_vi || []).map((item) => item.trim()).filter(Boolean),
    details_en: (project.details_en || []).map((item) => item.trim()).filter(Boolean),
    updated_at: new Date().toISOString(),
  };

  if (project.id && !String(project.id).startsWith('local-')) {
    const { data, error } = await supabase
      .from('portfolio_projects')
      .update(payload)
      .eq('id', project.id)
      .select('*')
      .single();
    if (error) throw error;
    return normalizeProject(data);
  }

  const { data, error } = await supabase
    .from('portfolio_projects')
    .upsert(payload, { onConflict: 'slug' })
    .select('*')
    .single();
  if (error) throw error;
  return normalizeProject(data);
}

export async function deleteProject(id) {
  if (!supabase) throw new Error('Supabase chưa được cấu hình (.env).');
  const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
  if (error) throw error;
}

export async function saveSiteData(nextSiteData) {
  if (!supabase) throw new Error('Supabase chưa được cấu hình (.env).');
  const { error } = await supabase
    .from('portfolio_site_data')
    .upsert(
      {
        id: 'main',
        data: nextSiteData,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' },
    );
  if (error) throw error;
}

export async function uploadAssetFile(file, folder = 'assets') {
  if (!supabase) throw new Error('Supabase chưa được cấu hình (.env).');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const storagePath = `${folder}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from('portfolio-assets')
    .upload(storagePath, file, {
      contentType: file.type || undefined,
      upsert: true,
    });

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from('portfolio-assets')
    .getPublicUrl(storagePath);

  return {
    publicUrl: data.publicUrl,
    fileName: file.name,
  };
}

export async function uploadResumePdf(file) {
  return uploadAssetFile(file, 'resume');
}
