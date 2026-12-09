import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Briefcase,
  Database,
  Eye,
  EyeOff,
  FolderGit2,
  Layers,
  Lock,
  LogOut,
  Palette,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import { ADMIN_EMAIL, isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { createProjectSlug, defaultProjects, defaultSiteData } from '../data/defaultPortfolioData';
import {
  deleteProject,
  fetchPortfolioBundle,
  isOwnerSession,
  saveProject,
  saveSiteData,
  seedDefaultsToSupabase,
  uploadAssetFile,
  uploadResumePdf,
} from '../services/portfolioService';
import ThemeTab from './admin/ThemeTab';
import CustomSectionsTab from './admin/CustomSectionsTab';
import SettingsTab from './admin/SettingsTab';
import './AdminPage.scss';

const emptyProjectForm = (nextOrder = 0) => ({
  id: '',
  slug: '',
  sort_order: nextOrder,
  is_visible: true,
  name: '',
  mark: 'P',
  tagsText: '',
  url: '',
  sources: [{ label: 'Frontend', href: '' }],
  meta_vi: '',
  meta_en: '',
  description_vi: '',
  description_en: '',
  details_vi_text: '',
  details_en_text: '',
});

const toProjectForm = (project) => ({
  id: project.id || '',
  slug: project.slug || '',
  sort_order: project.sort_order ?? 0,
  is_visible: project.is_visible !== false,
  name: project.name || '',
  mark: project.mark || 'P',
  tagsText: (project.tags || []).join(', '),
  url: project.url || '',
  sources: project.sources?.length ? project.sources.map((item) => ({ ...item })) : [{ label: 'Mã nguồn', href: '' }],
  meta_vi: project.meta_vi || '',
  meta_en: project.meta_en || '',
  description_vi: project.description_vi || '',
  description_en: project.description_en || '',
  details_vi_text: (project.details_vi || []).join('\n'),
  details_en_text: (project.details_en || []).join('\n'),
});

const fromProjectForm = (form) => ({
  id: form.id,
  slug: form.slug || createProjectSlug(form.name),
  sort_order: Number(form.sort_order) || 0,
  is_visible: form.is_visible,
  name: form.name,
  mark: form.mark,
  tags: form.tagsText.split(',').map((item) => item.trim()).filter(Boolean),
  url: form.url,
  sources: form.sources,
  meta_vi: form.meta_vi,
  meta_en: form.meta_en,
  description_vi: form.description_vi,
  description_en: form.description_en,
  details_vi: form.details_vi_text.split('\n').map((item) => item.trim()).filter(Boolean),
  details_en: form.details_en_text.split('\n').map((item) => item.trim()).filter(Boolean),
});

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(() => Boolean(isSupabaseConfigured && supabase));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginPending, setLoginPending] = useState(false);

  const [tab, setTab] = useState('projects');
  const [loadingData, setLoadingData] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const [projects, setProjects] = useState(defaultProjects);
  const [selectedProjectId, setSelectedProjectId] = useState(defaultProjects[0]?.id || '');
  const [projectForm, setProjectForm] = useState(() => toProjectForm(defaultProjects[0] || emptyProjectForm(0)));

  const [siteData, setSiteData] = useState(defaultSiteData);
  const [remoteStatus, setRemoteStatus] = useState({ hasProjects: false, hasSite: false });

  const showNotice = useCallback((type, text) => setNotice({ type, text }), []);

  const applyBundle = useCallback((bundle) => {
    setProjects(bundle.projects);
    setSiteData(bundle.siteData);
    setRemoteStatus({
      hasProjects: Boolean(bundle.hasRemoteProjects),
      hasSite: Boolean(bundle.hasRemoteSite),
    });
    if (bundle.projects.length) {
      const first = bundle.projects[0];
      setSelectedProjectId(first.id);
      setProjectForm(toProjectForm(first));
    } else {
      setSelectedProjectId('new');
      setProjectForm(emptyProjectForm(0));
    }
  }, []);

  const loadAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const bundle = await fetchPortfolioBundle({ includeHidden: true });
      applyBundle(bundle);
    } catch (error) {
      showNotice('error', error.message || 'Không thể tải dữ liệu.');
    } finally {
      setLoadingData(false);
    }
  }, [applyBundle, showNotice]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return undefined;
    }

    let mounted = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      const current = data.session;
      if (current && !isOwnerSession(current)) {
        await supabase.auth.signOut();
        setSession(null);
        showNotice('error', `Tài khoản ${current.user.email} không có quyền quản trị portfolio.`);
      } else {
        setSession(current);
      }
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!mounted) return;
      if (nextSession && !isOwnerSession(nextSession)) {
        await supabase.auth.signOut();
        setSession(null);
        showNotice('error', `Tài khoản ${nextSession.user.email} không có quyền quản trị portfolio.`);
        return;
      }
      setSession(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [showNotice]);

  useEffect(() => {
    if (!session || !isOwnerSession(session)) return undefined;
    let active = true;
    fetchPortfolioBundle({ includeHidden: true })
      .then((bundle) => {
        if (active) applyBundle(bundle);
      })
      .catch((error) => {
        if (active) showNotice('error', error.message || 'Không thể tải dữ liệu.');
      });
    return () => {
      active = false;
    };
  }, [applyBundle, session, showNotice]);

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!supabase) return;
    setLoginPending(true);
    setNotice(null);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      if (!isOwnerSession(data.session)) {
        await supabase.auth.signOut();
        throw new Error('Tài khoản này không có quyền truy cập quản trị.');
      }
      setPassword('');
      showNotice('success', 'Đăng nhập thành công.');
    } catch (error) {
      showNotice('error', error.message || 'Đăng nhập thất bại.');
    } finally {
      setLoginPending(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setEmail('');
    setPassword('');
    showNotice('info', 'Đã đăng xuất.');
  };

  const handleSeedDefaults = async () => {
    setBusy(true);
    setNotice(null);
    try {
      await seedDefaultsToSupabase();
      await loadAdminData();
      showNotice('success', 'Đã đồng bộ toàn bộ dữ liệu mặc định lên Supabase.');
    } catch (error) {
      showNotice('error', error.message || 'Không thể đồng bộ dữ liệu lên Supabase.');
    } finally {
      setBusy(false);
    }
  };

  const selectProject = (project) => {
    setSelectedProjectId(project.id);
    setProjectForm(toProjectForm(project));
  };

  const handleCreateNewProject = () => {
    setSelectedProjectId('new');
    setProjectForm(emptyProjectForm(projects.length));
  };

  const handleSaveProject = async (event) => {
    event.preventDefault();
    if (!projectForm.name.trim()) {
      showNotice('error', 'Tên dự án không được để trống.');
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const saved = await saveProject(fromProjectForm(projectForm));
      await loadAdminData();
      setSelectedProjectId(saved.id);
      setProjectForm(toProjectForm(saved));
      showNotice('success', `Đã lưu dự án "${saved.name}".`);
    } catch (error) {
      showNotice('error', error.message || 'Lỗi khi lưu dự án.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProject = async (project) => {
    if (String(project.id).startsWith('local-')) {
      showNotice('info', 'Dự án này đang ở bản fallback local. Hãy bấm "Đồng bộ bản gốc lên DB" trước nếu muốn quản lý trên DB.');
      return;
    }
    if (!window.confirm(`Xóa dự án "${project.name}"?`)) return;
    setBusy(true);
    setNotice(null);
    try {
      await deleteProject(project.id);
      await loadAdminData();
      showNotice('success', `Đã xóa dự án "${project.name}".`);
    } catch (error) {
      showNotice('error', error.message || 'Không thể xóa dự án.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleVisible = async (project) => {
    if (String(project.id).startsWith('local-')) {
      showNotice('info', 'Hãy bấm "Đồng bộ bản gốc lên DB" trước để bật/tắt hiển thị trên DB.');
      return;
    }
    setBusy(true);
    try {
      await saveProject({ ...project, is_visible: !project.is_visible });
      await loadAdminData();
      showNotice('success', `Đã ${project.is_visible ? 'ẩn' : 'hiện'} dự án "${project.name}".`);
    } catch (error) {
      showNotice('error', error.message || 'Không thể đổi trạng thái hiển thị.');
    } finally {
      setBusy(false);
    }
  };

  const handleMoveProject = async (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const current = projects[index];
    const target = projects[targetIndex];
    if (String(current.id).startsWith('local-') || String(target.id).startsWith('local-')) {
      showNotice('info', 'Hãy bấm "Đồng bộ bản gốc lên DB" trước khi sắp xếp thứ tự trên DB.');
      return;
    }
    setBusy(true);
    try {
      await Promise.all([
        saveProject({ ...current, sort_order: targetIndex }),
        saveProject({ ...target, sort_order: index }),
      ]);
      await loadAdminData();
    } catch (error) {
      showNotice('error', error.message || 'Không thể sắp xếp thứ tự.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSiteSection = async (successMessage) => {
    setBusy(true);
    setNotice(null);
    try {
      await saveSiteData(siteData);
      setRemoteStatus((prev) => ({ ...prev, hasSite: true }));
      showNotice('success', successMessage);
    } catch (error) {
      showNotice('error', error.message || 'Lỗi khi lưu cấu hình trang.');
    } finally {
      setBusy(false);
    }
  };

  const handleResumeUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showNotice('error', 'Vui lòng chọn file định dạng PDF.');
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const { publicUrl, fileName } = await uploadResumePdf(file);
      const nextSiteData = {
        ...siteData,
        resume: {
          isAvailable: true,
          href: publicUrl,
          downloadName: fileName,
        },
      };
      setSiteData(nextSiteData);
      await saveSiteData(nextSiteData);
      setRemoteStatus((prev) => ({ ...prev, hasSite: true }));
      showNotice('success', `Đã upload CV "${fileName}" lên Supabase Storage và bật nút tải CV trên Hero.`);
    } catch (error) {
      showNotice('error', error.message || 'Upload CV thất bại. Kiểm tra bucket "portfolio-assets" trong Supabase.');
    } finally {
      setBusy(false);
      event.target.value = '';
    }
  };

  const handleUploadImage = async (event, folder, onDone) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setNotice(null);
    try {
      const { publicUrl, fileName } = await uploadAssetFile(file, folder);
      onDone(publicUrl);
      showNotice('info', `Đã upload ảnh "${fileName}". Nhớ bấm nút Lưu ở cuối tab để cập nhật lên trang.`);
    } catch (error) {
      showNotice('error', error.message || 'Upload ảnh thất bại.');
    } finally {
      setBusy(false);
      event.target.value = '';
    }
  };

  if (!isSupabaseConfigured) {
    return (
      <main className="admin-shell">
        <div className="admin-container admin-auth-wrap">
          <div className="admin-card">
            <div className="admin-header">
              <div>
                <h1>Portfolio Admin</h1>
                <p>Chưa kết nối Supabase</p>
              </div>
              <Link className="admin-btn sm" to="/"><ArrowLeft size={15} /> Về Portfolio</Link>
            </div>
            <div className="admin-alert info">
              <div>
                <strong>Bạn cần hoàn tất 3 bước cấu hình local:</strong>
                <ol>
                  <li>Tạo project miễn phí trên <strong>supabase.com</strong>.</li>
                  <li>Copy file <code>.env.example</code> thành <code>.env.local</code> và điền <code>VITE_SUPABASE_URL</code>, <code>VITE_SUPABASE_PUBLISHABLE_KEY</code>.</li>
                  <li>Mở <strong>SQL Editor</strong> trong Supabase, chạy toàn bộ file <code>supabase/schema.sql</code> và tạo tài khoản admin trong <strong>Authentication → Users</strong> (email: <code>{ADMIN_EMAIL}</code>).</li>
                </ol>
              </div>
            </div>
            <p style={{ margin: 0, color: '#635d73', fontSize: '0.88rem' }}>
              Xem hướng dẫn chi tiết trong file <code>SUPABASE_ADMIN_SETUP.md</code> ở thư mục gốc dự án. Trang Portfolio công khai tại <code>/</code> vẫn chạy bình thường với dữ liệu mặc định.
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="admin-shell">
        <div className="admin-container admin-auth-wrap">
          <div className="admin-card">Đang kiểm tra phiên đăng nhập...</div>
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="admin-shell">
        <div className="admin-container admin-auth-wrap">
          <div className="admin-card">
            <div className="admin-header">
              <div>
                <h1><Lock size={20} style={{ verticalAlign: '-3px', marginRight: 6 }} />Admin Portfolio</h1>
                <p>Chỉ tài khoản chủ sở hữu mới được truy cập</p>
              </div>
              <Link className="admin-btn sm" to="/"><ArrowLeft size={15} /> Xem Web</Link>
            </div>
            {notice ? <div className={`admin-alert ${notice.type}`}>{notice.text}</div> : null}
            <form onSubmit={handleLogin} className="admin-section-stack">
              <div className="admin-field">
                <label htmlFor="admin-email">Email quản trị</label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email quản trị"
                />
              </div>
              <div className="admin-field">
                <label htmlFor="admin-password">Mật khẩu</label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu Supabase Auth"
                />
              </div>
              <button className="admin-btn primary" type="submit" disabled={loginPending}>
                {loginPending ? 'Đang đăng nhập...' : 'Đăng nhập Admin'}
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  const needsInitialSeed = !remoteStatus.hasProjects || !remoteStatus.hasSite;
  const moveSkillGroup = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= siteData.skills.length) return;
    setSiteData((prev) => {
      const next = [...prev.skills];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, skills: next };
    });
  };

  return (
    <main className="admin-shell">
      <div className="admin-container">
        <header className="admin-header">
          <div>
            <h1>Quản trị Portfolio (Toàn quyền)</h1>
            <p>Đăng nhập với: <strong>{session.user.email}</strong></p>
          </div>
          <div className="admin-header-actions">
            <span className={`admin-badge ${needsInitialSeed ? 'warn' : ''}`}>
              <Database size={14} />
              {needsInitialSeed ? 'DB chưa đồng bộ đủ (đang dùng bản gốc)' : 'Đã đồng bộ Supabase'}
            </span>
            <button type="button" className="admin-btn sm" onClick={handleSeedDefaults} disabled={busy}>
              <Database size={14} /> Đồng bộ bản gốc lên DB
            </button>
            <Link className="admin-btn sm" to="/"><ArrowLeft size={14} /> Xem Portfolio</Link>
            <button type="button" className="admin-btn sm danger" onClick={handleLogout}>
              <LogOut size={14} /> Đăng xuất
            </button>
          </div>
        </header>

        {notice ? (
          <div className={`admin-alert ${notice.type}`}>
            <span>{notice.text}</span>
            <button type="button" className="admin-btn sm" onClick={() => setNotice(null)}>Đóng</button>
          </div>
        ) : null}

        {needsInitialSeed ? (
          <div className="admin-alert info">
            <div>
              <strong>Gợi ý lần đầu dùng:</strong> Bảng trên Supabase hiện đang trống. Hãy bấm nút <strong>“Đồng bộ bản gốc lên DB”</strong> ở góc trên để đẩy toàn bộ dữ liệu hiện tại lên Supabase trước khi chỉnh sửa.
            </div>
          </div>
        ) : null}

        <div className="admin-tabs" role="tablist">
          <button type="button" className={`admin-tab ${tab === 'projects' ? 'active' : ''}`} onClick={() => setTab('projects')}>
            <FolderGit2 size={16} /> Dự án ({projects.length})
          </button>
          <button type="button" className={`admin-tab ${tab === 'theme' ? 'active' : ''}`} onClick={() => setTab('theme')}>
            <Palette size={16} /> Màu sắc & Giao diện
          </button>
          <button type="button" className={`admin-tab ${tab === 'hero' ? 'active' : ''}`} onClick={() => setTab('hero')}>
            <Upload size={16} /> Hero, Thẻ ID & CV
          </button>
          <button type="button" className={`admin-tab ${tab === 'experience' ? 'active' : ''}`} onClick={() => setTab('experience')}>
            <Briefcase size={16} /> Kinh nghiệm & Kỹ năng
          </button>
          <button type="button" className={`admin-tab ${tab === 'about' ? 'active' : ''}`} onClick={() => setTab('about')}>
            <UserCheck size={16} /> Giới thiệu & Liên hệ
          </button>
          <button type="button" className={`admin-tab ${tab === 'custom' ? 'active' : ''}`} onClick={() => setTab('custom')}>
            <Layers size={16} /> Thêm Section mới ({(siteData.customSections || []).length})
          </button>
          <button type="button" className={`admin-tab ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>
            <Settings size={16} /> Bố cục & Sao lưu
          </button>
        </div>

        {loadingData ? <div className="admin-card">Đang tải dữ liệu...</div> : null}

        {!loadingData && tab === 'projects' ? (
          <div className="admin-split">
            <aside className="admin-card">
              <div className="admin-subcard-head">
                <h3>Danh sách dự án</h3>
                <button type="button" className="admin-btn sm primary" onClick={handleCreateNewProject}>
                  <Plus size={14} /> Thêm mới
                </button>
              </div>
              <div className="admin-project-list">
                {projects.map((project, index) => (
                  <div
                    key={project.id || project.name}
                    className={`admin-project-item ${selectedProjectId === project.id ? 'active' : ''} ${project.is_visible === false ? 'hidden-item' : ''}`}
                    onClick={() => selectProject(project)}
                  >
                    <div className="admin-project-top">
                      <strong>{project.name}</strong>
                      <span className={`admin-badge ${project.is_visible === false ? 'muted' : ''}`}>
                        {project.is_visible === false ? 'Đang ẩn' : `#${index + 1}`}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#676177' }}>
                      {(project.tags || []).slice(0, 4).join(' · ')}
                    </div>
                    <div className="admin-project-actions" onClick={(e) => e.stopPropagation()}>
                      <button type="button" className="admin-btn sm" disabled={busy || index === 0} onClick={() => handleMoveProject(index, -1)} title="Lên">
                        <ArrowUp size={13} />
                      </button>
                      <button type="button" className="admin-btn sm" disabled={busy || index === projects.length - 1} onClick={() => handleMoveProject(index, 1)} title="Xuống">
                        <ArrowDown size={13} />
                      </button>
                      <button type="button" className="admin-btn sm" disabled={busy} onClick={() => handleToggleVisible(project)}>
                        {project.is_visible === false ? <Eye size={13} /> : <EyeOff size={13} />}
                        {project.is_visible === false ? 'Hiện' : 'Ẩn'}
                      </button>
                      <button type="button" className="admin-btn sm danger" disabled={busy} onClick={() => handleDeleteProject(project)}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <section className="admin-card">
              <form onSubmit={handleSaveProject}>
                <div className="admin-subcard-head">
                  <h3>{selectedProjectId === 'new' ? 'Thêm dự án mới' : `Chỉnh sửa: ${projectForm.name}`}</h3>
                  <label className="admin-checkbox">
                    <input
                      type="checkbox"
                      checked={projectForm.is_visible}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, is_visible: e.target.checked }))}
                    />
                    Hiển thị công khai
                  </label>
                </div>

                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Tên dự án *</label>
                    <input
                      value={projectForm.name}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Ví dụ: MeGo"
                      required
                    />
                  </div>
                  <div className="admin-field">
                    <label>Ký tự đại diện (Mark) & Thứ tự</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={projectForm.mark}
                        maxLength={2}
                        onChange={(e) => setProjectForm((prev) => ({ ...prev, mark: e.target.value }))}
                        placeholder="M"
                      />
                      <input
                        type="number"
                        value={projectForm.sort_order}
                        onChange={(e) => setProjectForm((prev) => ({ ...prev, sort_order: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="admin-field">
                    <label>Link Demo trực tiếp</label>
                    <input
                      value={projectForm.url}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, url: e.target.value }))}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="admin-field">
                    <label>Tags công nghệ (cách nhau dấu phẩy)</label>
                    <input
                      value={projectForm.tagsText}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, tagsText: e.target.value }))}
                      placeholder="Node.js, Express, MongoDB, React"
                    />
                  </div>
                  <div className="admin-field">
                    <label>Meta (Tiếng Việt)</label>
                    <input
                      value={projectForm.meta_vi}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, meta_vi: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Meta (English)</label>
                    <input
                      value={projectForm.meta_en}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, meta_en: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Mô tả ngắn (Tiếng Việt)</label>
                    <textarea
                      value={projectForm.description_vi}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, description_vi: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Mô tả ngắn (English)</label>
                    <textarea
                      value={projectForm.description_en}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, description_en: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Chi tiết đầu việc (Tiếng Việt — mỗi dòng 1 ý)</label>
                    <textarea
                      value={projectForm.details_vi_text}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, details_vi_text: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Chi tiết đầu việc (English — mỗi dòng 1 ý)</label>
                    <textarea
                      value={projectForm.details_en_text}
                      onChange={(e) => setProjectForm((prev) => ({ ...prev, details_en_text: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="admin-subcard">
                  <div className="admin-subcard-head">
                    <h4>Link mã nguồn (GitLab / GitHub)</h4>
                    <button
                      type="button"
                      className="admin-btn sm"
                      onClick={() => setProjectForm((prev) => ({ ...prev, sources: [...prev.sources, { label: 'Backend', href: '' }] }))}
                    >
                      <Plus size={14} /> Thêm link
                    </button>
                  </div>
                  {projectForm.sources.map((source, idx) => (
                    <div className="admin-row-inline" key={idx}>
                      <input
                        value={source.label}
                        placeholder="Frontend / Backend / Mã nguồn"
                        onChange={(e) => setProjectForm((prev) => ({
                          ...prev,
                          sources: prev.sources.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)),
                        }))}
                      />
                      <input
                        value={source.href}
                        placeholder="https://gitlab.com/..."
                        onChange={(e) => setProjectForm((prev) => ({
                          ...prev,
                          sources: prev.sources.map((item, i) => (i === idx ? { ...item, href: e.target.value } : item)),
                        }))}
                      />
                      <button
                        type="button"
                        className="admin-btn sm danger"
                        onClick={() => setProjectForm((prev) => ({
                          ...prev,
                          sources: prev.sources.filter((_, i) => i !== idx),
                        }))}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="admin-footer-bar">
                  <button type="submit" className="admin-btn primary" disabled={busy}>
                    <Save size={16} /> {busy ? 'Đang lưu...' : 'Lưu dự án'}
                  </button>
                </div>
              </form>
            </section>
          </div>
        ) : null}

        {!loadingData && tab === 'theme' ? (
          <ThemeTab
            siteData={siteData}
            setSiteData={setSiteData}
            busy={busy}
            onSave={() => handleSaveSiteSection('Đã lưu bảng màu và giao diện mới.')}
          />
        ) : null}

        {!loadingData && tab === 'hero' ? (
          <section className="admin-card admin-section-stack">
            <div className="admin-subcard-head">
              <h3>Phần mở đầu (Hero), Thẻ đeo ID & CV PDF</h3>
            </div>
            <div className="admin-form-grid">
              <div className="admin-field">
                <label>Tên hiển thị lớn</label>
                <input
                  value={siteData.hero.name}
                  onChange={(e) => setSiteData((prev) => ({ ...prev, hero: { ...prev.hero, name: e.target.value } }))}
                />
              </div>
              <div className="admin-field">
                <label>Công nghệ chạy chữ (Marquee, cách nhau dấu phẩy)</label>
                <input
                  value={(siteData.hero.marqueeTech || []).join(', ')}
                  onChange={(e) => setSiteData((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, marqueeTech: e.target.value.split(',').map((item) => item.trim()).filter(Boolean) },
                  }))}
                />
              </div>
              <div className="admin-field">
                <label>Trạng thái tìm việc (VI / EN)</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <input
                    value={siteData.hero.status.vi}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, status: { ...prev.hero.status, vi: e.target.value } },
                    }))}
                  />
                  <input
                    value={siteData.hero.status.en}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, status: { ...prev.hero.status, en: e.target.value } },
                    }))}
                  />
                </div>
              </div>
              <div className="admin-field">
                <label>Chữ nút CTA chính (VI / EN)</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <input
                    value={siteData.hero.ctaLabel?.vi || ''}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, ctaLabel: { ...prev.hero.ctaLabel, vi: e.target.value } },
                    }))}
                  />
                  <input
                    value={siteData.hero.ctaLabel?.en || ''}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, ctaLabel: { ...prev.hero.ctaLabel, en: e.target.value } },
                    }))}
                  />
                </div>
              </div>
              <div className="admin-field">
                <label>Giới thiệu Hero (VI)</label>
                <textarea
                  value={siteData.hero.intro.vi}
                  onChange={(e) => setSiteData((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, intro: { ...prev.hero.intro, vi: e.target.value } },
                  }))}
                />
              </div>
              <div className="admin-field">
                <label>Giới thiệu Hero (EN)</label>
                <textarea
                  value={siteData.hero.intro.en}
                  onChange={(e) => setSiteData((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, intro: { ...prev.hero.intro, en: e.target.value } },
                  }))}
                />
              </div>
            </div>

            <div className="admin-subcard">
              <div className="admin-subcard-head">
                <h4>Thẻ đeo ID (Identity Card)</h4>
              </div>
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Chữ trên dây đeo</label>
                  <input
                    value={siteData.identityCard?.lanyardText || ''}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      identityCard: { ...prev.identityCard, lanyardText: e.target.value },
                    }))}
                  />
                </div>
                <div className="admin-field">
                  <label>Tên & Vai trò trên thẻ</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <input
                      value={siteData.identityCard?.name || ''}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        identityCard: { ...prev.identityCard, name: e.target.value },
                      }))}
                    />
                    <input
                      value={siteData.identityCard?.role || ''}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        identityCard: { ...prev.identityCard, role: e.target.value },
                      }))}
                    />
                  </div>
                </div>
                <div className="admin-field full">
                  <label>Ảnh thẻ đeo (URL hoặc Upload ảnh mới)</label>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    {siteData.identityCard?.photoUrl ? <img className="admin-thumb" src={siteData.identityCard.photoUrl} alt="Avatar" /> : null}
                    <input
                      style={{ flex: 1 }}
                      value={siteData.identityCard?.photoUrl || ''}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        identityCard: { ...prev.identityCard, photoUrl: e.target.value },
                      }))}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ width: 'auto' }}
                      disabled={busy}
                      onChange={(e) => handleUploadImage(e, 'avatars', (url) => setSiteData((prev) => ({
                        ...prev,
                        identityCard: { ...prev.identityCard, photoUrl: url },
                      })))}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="admin-subcard">
              <div className="admin-subcard-head">
                <h4>Các thẻ thống kê (Stats)</h4>
                <button
                  type="button"
                  className="admin-btn sm"
                  onClick={() => setSiteData((prev) => ({
                    ...prev,
                    hero: {
                      ...prev.hero,
                      stats: [...prev.hero.stats, { value: '10+', suffix: '', label: { vi: 'Thống kê mới', en: 'New stat' } }],
                    },
                  }))}
                >
                  <Plus size={14} /> Thêm thẻ
                </button>
              </div>
              {siteData.hero.stats.map((stat, idx) => (
                <div className="admin-form-grid" key={idx} style={{ marginBottom: 12 }}>
                  <div className="admin-field">
                    <label>Số liệu #{idx + 1} (Value / Suffix)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8 }}>
                      <input
                        value={stat.value}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          hero: {
                            ...prev.hero,
                            stats: prev.hero.stats.map((s, i) => (i === idx ? { ...s, value: e.target.value } : s)),
                          },
                        }))}
                      />
                      <input
                        value={stat.suffix || ''}
                        placeholder="/4.0"
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          hero: {
                            ...prev.hero,
                            stats: prev.hero.stats.map((s, i) => (i === idx ? { ...s, suffix: e.target.value } : s)),
                          },
                        }))}
                      />
                      <button
                        type="button"
                        className="admin-btn sm danger"
                        onClick={() => setSiteData((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, stats: prev.hero.stats.filter((_, i) => i !== idx) },
                        }))}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="admin-field">
                    <label>Chú thích #{idx + 1} (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={stat.label.vi}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          hero: {
                            ...prev.hero,
                            stats: prev.hero.stats.map((s, i) => (i === idx ? { ...s, label: { ...s.label, vi: e.target.value } } : s)),
                          },
                        }))}
                      />
                      <input
                        value={stat.label.en}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          hero: {
                            ...prev.hero,
                            stats: prev.hero.stats.map((s, i) => (i === idx ? { ...s, label: { ...s.label, en: e.target.value } } : s)),
                          },
                        }))}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-subcard">
              <div className="admin-subcard-head">
                <h4>Quản lý CV / Resume PDF</h4>
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={Boolean(siteData.resume?.isAvailable)}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      resume: { ...prev.resume, isAvailable: e.target.checked },
                    }))}
                  />
                  Hiển thị nút Tải CV trên trang chủ
                </label>
              </div>
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Đường dẫn file CV PDF</label>
                  <input
                    value={siteData.resume?.href || ''}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      resume: { ...prev.resume, href: e.target.value },
                    }))}
                  />
                </div>
                <div className="admin-field">
                  <label>Upload file PDF mới lên Supabase Storage</label>
                  <input type="file" accept="application/pdf,.pdf" onChange={handleResumeUpload} disabled={busy} />
                  <small>Sau khi chọn file PDF, hệ thống sẽ tự upload lên bucket <code>portfolio-assets</code> và lưu link mới.</small>
                </div>
              </div>
            </div>

            <div className="admin-footer-bar">
              <button
                type="button"
                className="admin-btn primary"
                disabled={busy}
                onClick={() => handleSaveSiteSection('Đã lưu phần Hero, Thẻ ID & cấu hình CV.')}
              >
                <Save size={16} /> Lưu thay đổi Hero & CV
              </button>
            </div>
          </section>
        ) : null}

        {!loadingData && tab === 'experience' ? (
          <section className="admin-card admin-section-stack">
            <div className="admin-subcard-head">
              <h3>Kinh nghiệm làm việc</h3>
              <button
                type="button"
                className="admin-btn sm"
                onClick={() => setSiteData((prev) => ({
                  ...prev,
                  experience: {
                    ...prev.experience,
                    roles: [
                      ...prev.experience.roles,
                      {
                        id: `role-${Date.now()}`,
                        title: { vi: 'Vị trí mới', en: 'New Role' },
                        meta: { vi: '', en: '' },
                        tags: [],
                        description: { vi: '', en: '' },
                        details: { vi: [], en: [] },
                      },
                    ],
                  },
                }))}
              >
                <Plus size={14} /> Thêm kinh nghiệm
              </button>
            </div>

            {siteData.experience.roles.map((role, idx) => (
              <div className="admin-subcard" key={role.id || idx}>
                <div className="admin-subcard-head">
                  <h4>Mục kinh nghiệm #{idx + 1}</h4>
                  <button
                    type="button"
                    className="admin-btn sm danger"
                    onClick={() => setSiteData((prev) => ({
                      ...prev,
                      experience: { ...prev.experience, roles: prev.experience.roles.filter((_, i) => i !== idx) },
                    }))}
                  >
                    <Trash2 size={14} /> Xóa
                  </button>
                </div>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Tiêu đề (VI)</label>
                    <input
                      value={role.title.vi}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (i === idx ? { ...r, title: { ...r.title, vi: e.target.value } } : r)),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Tiêu đề (EN)</label>
                    <input
                      value={role.title.en}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (i === idx ? { ...r, title: { ...r.title, en: e.target.value } } : r)),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Thời gian / Vai trò (VI)</label>
                    <input
                      value={role.meta.vi}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (i === idx ? { ...r, meta: { ...r.meta, vi: e.target.value } } : r)),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Thời gian / Vai trò (EN)</label>
                    <input
                      value={role.meta.en}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (i === idx ? { ...r, meta: { ...r.meta, en: e.target.value } } : r)),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field full">
                    <label>Tags công nghệ (cách nhau dấu phẩy)</label>
                    <input
                      value={(role.tags || []).join(', ')}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (
                            i === idx ? { ...r, tags: e.target.value.split(',').map((item) => item.trim()).filter(Boolean) } : r
                          )),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Mô tả (VI)</label>
                    <textarea
                      value={role.description.vi}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (i === idx ? { ...r, description: { ...r.description, vi: e.target.value } } : r)),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Mô tả (EN)</label>
                    <textarea
                      value={role.description.en}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (i === idx ? { ...r, description: { ...r.description, en: e.target.value } } : r)),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Chi tiết (VI — mỗi dòng 1 ý)</label>
                    <textarea
                      value={(role.details.vi || []).join('\n')}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (
                            i === idx ? { ...r, details: { ...r.details, vi: e.target.value.split('\n').filter((line) => line.trim()) } } : r
                          )),
                        },
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Chi tiết (EN — mỗi dòng 1 ý)</label>
                    <textarea
                      value={(role.details.en || []).join('\n')}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        experience: {
                          ...prev.experience,
                          roles: prev.experience.roles.map((r, i) => (
                            i === idx ? { ...r, details: { ...r.details, en: e.target.value.split('\n').filter((line) => line.trim()) } } : r
                          )),
                        },
                      }))}
                    />
                  </div>
                </div>
              </div>
            ))}

            <div className="admin-subcard-head" style={{ marginTop: 12 }}>
              <h3>Nhóm kỹ năng (Skills)</h3>
              <button
                type="button"
                className="admin-btn sm"
                onClick={() => setSiteData((prev) => ({
                  ...prev,
                  skills: [
                    ...prev.skills,
                    {
                      id: `skill-${Date.now()}`,
                      title: { vi: 'Nhóm kỹ năng mới', en: 'New Skill Group' },
                      tone: '',
                      wide: false,
                      tags: ['Docker', 'Redis'],
                    },
                  ],
                }))}
              >
                <Plus size={14} /> Thêm nhóm kỹ năng
              </button>
            </div>
            {siteData.skills.map((group, idx) => (
              <div className="admin-subcard" key={group.id || idx}>
                <div className="admin-subcard-head">
                  <h4>Nhóm #{idx + 1}: {group.title.vi}</h4>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="admin-btn sm" disabled={idx === 0} onClick={() => moveSkillGroup(idx, -1)}>
                      <ArrowUp size={13} />
                    </button>
                    <button type="button" className="admin-btn sm" disabled={idx === siteData.skills.length - 1} onClick={() => moveSkillGroup(idx, 1)}>
                      <ArrowDown size={13} />
                    </button>
                    <button
                      type="button"
                      className="admin-btn sm danger"
                      onClick={() => setSiteData((prev) => ({
                        ...prev,
                        skills: prev.skills.filter((_, i) => i !== idx),
                      }))}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Tên nhóm (VI)</label>
                    <input
                      value={group.title.vi}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        skills: prev.skills.map((g, i) => (i === idx ? { ...g, title: { ...g.title, vi: e.target.value } } : g)),
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Tên nhóm (EN)</label>
                    <input
                      value={group.title.en}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        skills: prev.skills.map((g, i) => (i === idx ? { ...g, title: { ...g.title, en: e.target.value } } : g)),
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Kỹ năng (cách nhau dấu phẩy)</label>
                    <input
                      value={(group.tags || []).join(', ')}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        skills: prev.skills.map((g, i) => (
                          i === idx ? { ...g, tags: e.target.value.split(',').map((item) => item.trim()).filter(Boolean) } : g
                        )),
                      }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Kiểu ô hiển thị</label>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <select
                        value={group.tone || ''}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          skills: prev.skills.map((g, i) => (i === idx ? { ...g, tone: e.target.value } : g)),
                        }))}
                      >
                        <option value="">Mặc định (Trắng)</option>
                        <option value="purple">Accent chính (purple)</option>
                        <option value="lilac">Accent nhạt (lilac)</option>
                        <option value="dark">Nền tối (dark)</option>
                      </select>
                      <label className="admin-checkbox" style={{ whiteSpace: 'nowrap' }}>
                        <input
                          type="checkbox"
                          checked={Boolean(group.wide)}
                          onChange={(e) => setSiteData((prev) => ({
                            ...prev,
                            skills: prev.skills.map((g, i) => (i === idx ? { ...g, wide: e.target.checked } : g)),
                          }))}
                        />
                        Ô rộng
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="admin-footer-bar">
              <button
                type="button"
                className="admin-btn primary"
                disabled={busy}
                onClick={() => handleSaveSiteSection('Đã lưu Kinh nghiệm & Kỹ năng.')}
              >
                <Save size={16} /> Lưu Kinh nghiệm & Kỹ năng
              </button>
            </div>
          </section>
        ) : null}

        {!loadingData && tab === 'about' ? (
          <section className="admin-card admin-section-stack">
            <div className="admin-subcard-head">
              <h3>Giới thiệu (About), Chứng chỉ & Liên hệ</h3>
            </div>

            <div className="admin-form-grid">
              <div className="admin-field">
                <label>Tóm tắt bản thân (VI)</label>
                <textarea
                  value={siteData.about.summary.vi}
                  onChange={(e) => setSiteData((prev) => ({
                    ...prev,
                    about: { ...prev.about, summary: { ...prev.about.summary, vi: e.target.value } },
                  }))}
                />
              </div>
              <div className="admin-field">
                <label>Tóm tắt bản thân (EN)</label>
                <textarea
                  value={siteData.about.summary.en}
                  onChange={(e) => setSiteData((prev) => ({
                    ...prev,
                    about: { ...prev.about, summary: { ...prev.about.summary, en: e.target.value } },
                  }))}
                />
              </div>
              <div className="admin-field">
                <label>Khu vực tìm việc (VI — ngăn cách bằng dấu →)</label>
                <input
                  value={`${siteData.about.location.vi} → ${siteData.about.locationNote.vi}`}
                  onChange={(e) => {
                    const [loc = '', note = ''] = e.target.value.split('→');
                    setSiteData((prev) => ({
                      ...prev,
                      about: {
                        ...prev.about,
                        location: { ...prev.about.location, vi: loc.trim() },
                        locationNote: { ...prev.about.locationNote, vi: note.trim() },
                      },
                    }));
                  }}
                />
              </div>
              <div className="admin-field">
                <label>Khu vực tìm việc (EN — ngăn cách bằng dấu →)</label>
                <input
                  value={`${siteData.about.location.en} → ${siteData.about.locationNote.en}`}
                  onChange={(e) => {
                    const [loc = '', note = ''] = e.target.value.split('→');
                    setSiteData((prev) => ({
                      ...prev,
                      about: {
                        ...prev.about,
                        location: { ...prev.about.location, en: loc.trim() },
                        locationNote: { ...prev.about.locationNote, en: note.trim() },
                      },
                    }));
                  }}
                />
              </div>
              <div className="admin-field">
                <label>Mô tả khu vực tìm việc (VI)</label>
                <input
                  value={siteData.about.locationDesc?.vi || ''}
                  onChange={(e) => setSiteData((prev) => ({
                    ...prev,
                    about: { ...prev.about, locationDesc: { ...prev.about.locationDesc, vi: e.target.value } },
                  }))}
                />
              </div>
              <div className="admin-field">
                <label>Mô tả khu vực tìm việc (EN)</label>
                <input
                  value={siteData.about.locationDesc?.en || ''}
                  onChange={(e) => setSiteData((prev) => ({
                    ...prev,
                    about: { ...prev.about, locationDesc: { ...prev.about.locationDesc, en: e.target.value } },
                  }))}
                />
              </div>
            </div>

            <div className="admin-subcard">
              <div className="admin-subcard-head">
                <h4>Bảng thông tin học vấn (About Rows)</h4>
                <button
                  type="button"
                  className="admin-btn sm"
                  onClick={() => setSiteData((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      rows: [...prev.about.rows, { label: { vi: 'Mục mới', en: 'New item' }, value: { vi: '', en: '' } }],
                    },
                  }))}
                >
                  <Plus size={14} /> Thêm dòng
                </button>
              </div>
              {siteData.about.rows.map((row, idx) => (
                <div className="admin-form-grid" key={idx} style={{ marginBottom: 10 }}>
                  <div className="admin-field">
                    <label>Nhãn #{idx + 1} (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={row.label.vi}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            rows: prev.about.rows.map((r, i) => (i === idx ? { ...r, label: { ...r.label, vi: e.target.value } } : r)),
                          },
                        }))}
                      />
                      <input
                        value={row.label.en}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            rows: prev.about.rows.map((r, i) => (i === idx ? { ...r, label: { ...r.label, en: e.target.value } } : r)),
                          },
                        }))}
                      />
                    </div>
                  </div>
                  <div className="admin-field">
                    <label>Giá trị #{idx + 1} (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8 }}>
                      <input
                        value={row.value.vi}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            rows: prev.about.rows.map((r, i) => (i === idx ? { ...r, value: { ...r.value, vi: e.target.value } } : r)),
                          },
                        }))}
                      />
                      <input
                        value={row.value.en}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            rows: prev.about.rows.map((r, i) => (i === idx ? { ...r, value: { ...r.value, en: e.target.value } } : r)),
                          },
                        }))}
                      />
                      <button
                        type="button"
                        className="admin-btn sm danger"
                        onClick={() => setSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, rows: prev.about.rows.filter((_, i) => i !== idx) },
                        }))}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-subcard">
              <div className="admin-subcard-head">
                <h4>Danh sách Chứng chỉ (Certifications)</h4>
                <button
                  type="button"
                  className="admin-btn sm"
                  onClick={() => setSiteData((prev) => ({
                    ...prev,
                    about: {
                      ...prev.about,
                      certifications: [
                        ...prev.about.certifications,
                        { key: `cert-${Date.now()}`, name: { vi: 'Chứng chỉ mới', en: 'New Certificate' }, issuer: 'Coursera', href: '' },
                      ],
                    },
                  }))}
                >
                  <Plus size={14} /> Thêm chứng chỉ
                </button>
              </div>
              {siteData.about.certifications.map((cert, idx) => (
                <div className="admin-form-grid" key={cert.key || idx} style={{ marginBottom: 12 }}>
                  <div className="admin-field">
                    <label>Tên chứng chỉ #{idx + 1} (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={cert.name.vi}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            certifications: prev.about.certifications.map((c, i) => (
                              i === idx ? { ...c, name: { ...c.name, vi: e.target.value } } : c
                            )),
                          },
                        }))}
                      />
                      <input
                        value={cert.name.en}
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            certifications: prev.about.certifications.map((c, i) => (
                              i === idx ? { ...c, name: { ...c.name, en: e.target.value } } : c
                            )),
                          },
                        }))}
                      />
                    </div>
                  </div>
                  <div className="admin-field">
                    <label>Đơn vị cấp & Link chứng chỉ</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr auto', gap: 8 }}>
                      <input
                        value={cert.issuer}
                        placeholder="FPT / Coursera"
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            certifications: prev.about.certifications.map((c, i) => (
                              i === idx ? { ...c, issuer: e.target.value } : c
                            )),
                          },
                        }))}
                      />
                      <input
                        value={cert.href}
                        placeholder="https://..."
                        onChange={(e) => setSiteData((prev) => ({
                          ...prev,
                          about: {
                            ...prev.about,
                            certifications: prev.about.certifications.map((c, i) => (
                              i === idx ? { ...c, href: e.target.value } : c
                            )),
                          },
                        }))}
                      />
                      <button
                        type="button"
                        className="admin-btn sm danger"
                        onClick={() => setSiteData((prev) => ({
                          ...prev,
                          about: { ...prev.about, certifications: prev.about.certifications.filter((_, i) => i !== idx) },
                        }))}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="admin-subcard">
              <div className="admin-subcard-head">
                <h4>Thông tin liên hệ (Contact)</h4>
              </div>
              <div className="admin-form-grid">
                <div className="admin-field full">
                  <label>Ảnh đại diện mục Contact (URL hoặc Upload ảnh mới)</label>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    {siteData.contact.photoUrl ? <img className="admin-thumb" src={siteData.contact.photoUrl} alt="Contact" /> : null}
                    <input
                      style={{ flex: 1 }}
                      value={siteData.contact.photoUrl || ''}
                      onChange={(e) => setSiteData((prev) => ({ ...prev, contact: { ...prev.contact, photoUrl: e.target.value } }))}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      style={{ width: 'auto' }}
                      disabled={busy}
                      onChange={(e) => handleUploadImage(e, 'avatars', (url) => setSiteData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, photoUrl: url },
                      })))}
                    />
                  </div>
                </div>
                <div className="admin-field">
                  <label>Email</label>
                  <input
                    value={siteData.contact.email}
                    onChange={(e) => setSiteData((prev) => ({ ...prev, contact: { ...prev.contact, email: e.target.value } }))}
                  />
                </div>
                <div className="admin-field">
                  <label>Số điện thoại</label>
                  <input
                    value={siteData.contact.phone}
                    onChange={(e) => setSiteData((prev) => ({ ...prev, contact: { ...prev.contact, phone: e.target.value } }))}
                  />
                </div>
                <div className="admin-field">
                  <label>GitHub URL</label>
                  <input
                    value={siteData.contact.github}
                    onChange={(e) => setSiteData((prev) => ({ ...prev, contact: { ...prev.contact, github: e.target.value } }))}
                  />
                </div>
                <div className="admin-field">
                  <label>GitLab URL</label>
                  <input
                    value={siteData.contact.gitlab}
                    onChange={(e) => setSiteData((prev) => ({ ...prev, contact: { ...prev.contact, gitlab: e.target.value } }))}
                  />
                </div>
                <div className="admin-field">
                  <label>LinkedIn URL</label>
                  <input
                    value={siteData.contact.linkedin}
                    onChange={(e) => setSiteData((prev) => ({ ...prev, contact: { ...prev.contact, linkedin: e.target.value } }))}
                  />
                </div>
                <div className="admin-field">
                  <label>Tiêu đề liên hệ (VI / EN)</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <input
                      value={siteData.contact.title.vi}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, title: { ...prev.contact.title, vi: e.target.value } },
                      }))}
                    />
                    <input
                      value={siteData.contact.title.en}
                      onChange={(e) => setSiteData((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, title: { ...prev.contact.title, en: e.target.value } },
                      }))}
                    />
                  </div>
                </div>
                <div className="admin-field">
                  <label>Lời mời hợp tác (VI)</label>
                  <input
                    value={siteData.contact.intro.vi}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, intro: { ...prev.contact.intro, vi: e.target.value } },
                    }))}
                  />
                </div>
                <div className="admin-field">
                  <label>Lời mời hợp tác (EN)</label>
                  <input
                    value={siteData.contact.intro.en}
                    onChange={(e) => setSiteData((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, intro: { ...prev.contact.intro, en: e.target.value } },
                    }))}
                  />
                </div>
              </div>
            </div>

            <div className="admin-footer-bar">
              <button
                type="button"
                className="admin-btn primary"
                disabled={busy}
                onClick={() => handleSaveSiteSection('Đã lưu thông tin Giới thiệu, Chứng chỉ & Liên hệ.')}
              >
                <Save size={16} /> Lưu Giới thiệu & Liên hệ
              </button>
            </div>
          </section>
        ) : null}

        {!loadingData && tab === 'custom' ? (
          <CustomSectionsTab
            siteData={siteData}
            setSiteData={setSiteData}
            busy={busy}
            onSave={() => handleSaveSiteSection('Đã lưu các phần tùy chỉnh mới.')}
          />
        ) : null}

        {!loadingData && tab === 'settings' ? (
          <SettingsTab
            siteData={siteData}
            setSiteData={setSiteData}
            busy={busy}
            onSave={() => handleSaveSiteSection('Đã lưu cài đặt chung & thương hiệu.')}
            onUploadImage={handleUploadImage}
            onShowNotice={showNotice}
          />
        ) : null}
      </div>
    </main>
  );
}
