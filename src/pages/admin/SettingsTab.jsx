import { Download, RotateCcw, Save, Upload } from 'lucide-react';
import { defaultSiteData } from '../../data/defaultPortfolioData';

const sectionNames = {
  projects: 'Dự án (Projects)',
  experience: 'Kinh nghiệm (Experience)',
  skills: 'Kỹ năng (Skills)',
  about: 'Giới thiệu (About)',
  contact: 'Liên hệ (Contact Card)',
};

export default function SettingsTab({
  siteData,
  setSiteData,
  busy,
  onSave,
  onUploadImage,
  onShowNotice,
}) {
  const sections = siteData.sections || defaultSiteData.sections;
  const branding = siteData.branding || defaultSiteData.branding;

  const updateSection = (key, updater) => {
    setSiteData((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [key]: updater(prev.sections?.[key] || defaultSiteData.sections[key]),
      },
    }));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || !parsed.hero) {
        throw new Error('File JSON không đúng định dạng cấu hình portfolio.');
      }
      setSiteData({ ...defaultSiteData, ...parsed });
      onShowNotice('info', 'Đã nạp dữ liệu từ file JSON. Hãy bấm "Lưu cài đặt chung" để ghi lên Supabase.');
    } catch (error) {
      onShowNotice('error', error.message || 'Không đọc được file JSON.');
    } finally {
      event.target.value = '';
    }
  };

  const handleResetAllSiteData = () => {
    if (!window.confirm('Khôi phục toàn bộ giao diện, màu sắc và nội dung (trừ bảng Dự án) về bản mặc định ban đầu?')) return;
    setSiteData(defaultSiteData);
    onShowNotice('info', 'Đã đưa bản nháp về mặc định. Hãy bấm "Lưu cài đặt chung" để cập nhật lên Supabase.');
  };

  return (
    <section className="admin-card admin-section-stack">
      <div className="admin-subcard-head">
        <h3>Thương hiệu, Tiêu đề các mục & Sao lưu</h3>
      </div>

      <div className="admin-subcard">
        <div className="admin-subcard-head">
          <h4>Thương hiệu (Logo, Tiêu đề tab trình duyệt & Footer)</h4>
        </div>
        <div className="admin-form-grid">
          <div className="admin-field">
            <label>Tiêu đề trang (Tab trình duyệt)</label>
            <input
              value={branding.siteTitle || ''}
              onChange={(e) => setSiteData((prev) => ({ ...prev, branding: { ...prev.branding, siteTitle: e.target.value } }))}
            />
          </div>
          <div className="admin-field">
            <label>Dòng bản quyền Footer</label>
            <input
              value={branding.footerCopyright || ''}
              onChange={(e) => setSiteData((prev) => ({ ...prev, branding: { ...prev.branding, footerCopyright: e.target.value } }))}
            />
          </div>
          <div className="admin-field">
            <label>Logo Navbar (URL hoặc Upload ảnh)</label>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              {branding.logoUrl ? <img className="admin-thumb" src={branding.logoUrl} alt="Logo" /> : null}
              <div style={{ flex: 1, display: 'grid', gap: 6 }}>
                <input
                  value={branding.logoUrl || ''}
                  onChange={(e) => setSiteData((prev) => ({ ...prev, branding: { ...prev.branding, logoUrl: e.target.value } }))}
                />
                <input
                  type="file"
                  accept="image/*"
                  disabled={busy}
                  onChange={(e) => onUploadImage(e, 'branding', (url) => setSiteData((prev) => ({ ...prev, branding: { ...prev.branding, logoUrl: url } })))}
                />
              </div>
            </div>
          </div>
          <div className="admin-field">
            <label>Logo Footer (URL hoặc Upload ảnh)</label>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              {branding.footerLogoUrl ? <img className="admin-thumb" src={branding.footerLogoUrl} alt="Footer logo" /> : null}
              <div style={{ flex: 1, display: 'grid', gap: 6 }}>
                <input
                  value={branding.footerLogoUrl || ''}
                  onChange={(e) => setSiteData((prev) => ({ ...prev, branding: { ...prev.branding, footerLogoUrl: e.target.value } }))}
                />
                <input
                  type="file"
                  accept="image/*"
                  disabled={busy}
                  onChange={(e) => onUploadImage(e, 'branding', (url) => setSiteData((prev) => ({ ...prev, branding: { ...prev.branding, footerLogoUrl: url } })))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-subcard">
        <div className="admin-subcard-head">
          <h4>Bật / Tắt & Đổi tên các mục sẵn có</h4>
        </div>
        {Object.entries(sectionNames).map(([key, label]) => {
          const sec = sections[key] || defaultSiteData.sections[key];
          return (
            <div className="admin-subcard" style={{ background: '#fff' }} key={key}>
              <div className="admin-subcard-head">
                <strong>{label}</strong>
                <label className="admin-checkbox">
                  <input
                    type="checkbox"
                    checked={sec.visible !== false}
                    onChange={(e) => updateSection(key, (cur) => ({ ...cur, visible: e.target.checked }))}
                  />
                  Hiển thị mục này
                </label>
              </div>
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Tên trên thanh Menu (VI / EN)</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <input
                      value={sec.navLabel?.vi || ''}
                      onChange={(e) => updateSection(key, (cur) => ({ ...cur, navLabel: { ...cur.navLabel, vi: e.target.value } }))}
                    />
                    <input
                      value={sec.navLabel?.en || ''}
                      onChange={(e) => updateSection(key, (cur) => ({ ...cur, navLabel: { ...cur.navLabel, en: e.target.value } }))}
                    />
                  </div>
                </div>
                {sec.title ? (
                  <div className="admin-field">
                    <label>Tiêu đề Section (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={sec.title?.vi || ''}
                        onChange={(e) => updateSection(key, (cur) => ({ ...cur, title: { ...cur.title, vi: e.target.value } }))}
                      />
                      <input
                        value={sec.title?.en || ''}
                        onChange={(e) => updateSection(key, (cur) => ({ ...cur, title: { ...cur.title, en: e.target.value } }))}
                      />
                    </div>
                  </div>
                ) : null}
                {sec.eyebrow ? (
                  <div className="admin-field">
                    <label>Eyebrow nhỏ phía trên (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={sec.eyebrow?.vi || ''}
                        onChange={(e) => updateSection(key, (cur) => ({ ...cur, eyebrow: { ...cur.eyebrow, vi: e.target.value } }))}
                      />
                      <input
                        value={sec.eyebrow?.en || ''}
                        onChange={(e) => updateSection(key, (cur) => ({ ...cur, eyebrow: { ...cur.eyebrow, en: e.target.value } }))}
                      />
                    </div>
                  </div>
                ) : null}
                {sec.intro ? (
                  <div className="admin-field">
                    <label>Mô tả ngắn đầu mục (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={sec.intro?.vi || ''}
                        onChange={(e) => updateSection(key, (cur) => ({ ...cur, intro: { ...cur.intro, vi: e.target.value } }))}
                      />
                      <input
                        value={sec.intro?.en || ''}
                        onChange={(e) => updateSection(key, (cur) => ({ ...cur, intro: { ...cur.intro, en: e.target.value } }))}
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="admin-subcard">
        <div className="admin-subcard-head">
          <h4>Sao lưu & Khôi phục cấu hình (JSON)</h4>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <button type="button" className="admin-btn sm" onClick={handleExportJson}>
            <Download size={14} /> Xuất bản sao lưu (.json)
          </button>
          <label className="admin-btn sm" style={{ cursor: 'pointer' }}>
            <Upload size={14} /> Nhập từ file (.json)
            <input type="file" accept="application/json,.json" hidden onChange={handleImportJson} />
          </label>
          <button type="button" className="admin-btn sm danger" onClick={handleResetAllSiteData}>
            <RotateCcw size={14} /> Khôi phục toàn bộ về mặc định
          </button>
        </div>
      </div>

      <div className="admin-footer-bar">
        <button type="button" className="admin-btn primary" disabled={busy} onClick={onSave}>
          <Save size={16} /> Lưu cài đặt chung
        </button>
      </div>
    </section>
  );
}
