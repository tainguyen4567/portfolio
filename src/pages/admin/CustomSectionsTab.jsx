import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Save, Trash2 } from 'lucide-react';

const createEmptySection = (index) => ({
  id: `custom-${Date.now()}`,
  isVisible: true,
  showInNav: false,
  placement: 'after-about',
  layout: 'cards',
  eyebrow: { vi: 'PHẦN MỞ RỘNG', en: 'CUSTOM SECTION' },
  title: { vi: `Mục mới #${index + 1}`, en: `New Section #${index + 1}` },
  intro: { vi: 'Mô tả ngắn cho phần này.', en: 'Short introduction for this section.' },
  items: [
    {
      id: `item-${Date.now()}`,
      badge: { vi: 'Nổi bật', en: 'Highlight' },
      title: { vi: 'Thẻ nội dung 1', en: 'Item 1' },
      subtitle: { vi: '2026', en: '2026' },
      description: { vi: 'Nội dung chi tiết...', en: 'Detailed description...' },
      linkLabel: { vi: 'Xem thêm', en: 'Learn more' },
      linkHref: '',
      tone: '',
      wide: false,
    },
  ],
});

const createEmptyItem = () => ({
  id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  badge: { vi: '', en: '' },
  title: { vi: 'Mục mới', en: 'New Item' },
  subtitle: { vi: '', en: '' },
  description: { vi: '', en: '' },
  linkLabel: { vi: 'Xem chi tiết', en: 'View details' },
  linkHref: '',
  tone: '',
  wide: false,
});

export default function CustomSectionsTab({ siteData, setSiteData, busy, onSave }) {
  const sections = siteData.customSections || [];

  const updateSections = (updater) => {
    setSiteData((prev) => ({
      ...prev,
      customSections: typeof updater === 'function' ? updater(prev.customSections || []) : updater,
    }));
  };

  const moveSection = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= sections.length) return;
    updateSections((list) => {
      const copy = [...list];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  return (
    <section className="admin-card admin-section-stack">
      <div className="admin-subcard-head">
        <div>
          <h3>Các phần tùy chỉnh thêm (Custom Sections)</h3>
          <p style={{ margin: '4px 0 0', color: '#676177', fontSize: '0.88rem' }}>
            Tạo thêm bất kỳ phần nào mới trên Portfolio (Giải thưởng, Hoạt động, Dịch vụ, Bài viết, Feedback...) và chọn vị trí hiển thị.
          </p>
        </div>
        <button
          type="button"
          className="admin-btn sm primary"
          onClick={() => updateSections((list) => [...list, createEmptySection(list.length)])}
        >
          <Plus size={14} /> Thêm phần mới
        </button>
      </div>

      {sections.length === 0 ? (
        <div className="admin-alert info">
          Chưa có phần tùy chỉnh nào. Bấm <strong>“+ Thêm phần mới”</strong> để tạo section mới bất kỳ!
        </div>
      ) : null}

      {sections.map((section, sIdx) => (
        <div className="admin-subcard" key={section.id || sIdx}>
          <div className="admin-subcard-head">
            <h4>{section.title?.vi || section.title?.en || `Section #${sIdx + 1}`}</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <button type="button" className="admin-btn sm" disabled={sIdx === 0} onClick={() => moveSection(sIdx, -1)}>
                <ArrowUp size={13} />
              </button>
              <button type="button" className="admin-btn sm" disabled={sIdx === sections.length - 1} onClick={() => moveSection(sIdx, 1)}>
                <ArrowDown size={13} />
              </button>
              <button
                type="button"
                className="admin-btn sm"
                onClick={() => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, isVisible: s.isVisible === false } : s)))}
              >
                {section.isVisible === false ? <Eye size={13} /> : <EyeOff size={13} />}
                {section.isVisible === false ? 'Hiện' : 'Ẩn'}
              </button>
              <button
                type="button"
                className="admin-btn sm danger"
                onClick={() => updateSections((list) => list.filter((_, i) => i !== sIdx))}
              >
                <Trash2 size={13} /> Xóa phần này
              </button>
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Vị trí hiển thị trên trang</label>
              <select
                value={section.placement || 'after-about'}
                onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, placement: e.target.value } : s)))}
              >
                <option value="after-hero">Ngay sau phần Hero</option>
                <option value="after-projects">Sau phần Dự án</option>
                <option value="after-experience">Sau phần Kinh nghiệm</option>
                <option value="after-skills">Sau phần Kỹ năng</option>
                <option value="after-about">Sau phần Giới thiệu</option>
              </select>
            </div>
            <div className="admin-field">
              <label>Kiểu bố cục (Layout)</label>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <select
                  value={section.layout || 'cards'}
                  onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, layout: e.target.value } : s)))}
                >
                  <option value="cards">Lưới thẻ (Cards)</option>
                  <option value="list">Danh sách (List)</option>
                  <option value="banner">Banner nổi bật</option>
                </select>
                <label className="admin-checkbox" style={{ whiteSpace: 'nowrap' }}>
                  <input
                    type="checkbox"
                    checked={Boolean(section.showInNav)}
                    onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, showInNav: e.target.checked } : s)))}
                  />
                  Hiện trên Menu
                </label>
              </div>
            </div>
            <div className="admin-field">
              <label>Tiêu đề nhỏ Eyebrow (VI / EN)</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <input
                  value={section.eyebrow?.vi || ''}
                  placeholder="VI"
                  onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, eyebrow: { ...s.eyebrow, vi: e.target.value } } : s)))}
                />
                <input
                  value={section.eyebrow?.en || ''}
                  placeholder="EN"
                  onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, eyebrow: { ...s.eyebrow, en: e.target.value } } : s)))}
                />
              </div>
            </div>
            <div className="admin-field">
              <label>Tiêu đề chính (VI / EN)</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <input
                  value={section.title?.vi || ''}
                  placeholder="VI"
                  onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, title: { ...s.title, vi: e.target.value } } : s)))}
                />
                <input
                  value={section.title?.en || ''}
                  placeholder="EN"
                  onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, title: { ...s.title, en: e.target.value } } : s)))}
                />
              </div>
            </div>
            <div className="admin-field">
              <label>Mô tả mở đầu (VI)</label>
              <input
                value={section.intro?.vi || ''}
                onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, intro: { ...s.intro, vi: e.target.value } } : s)))}
              />
            </div>
            <div className="admin-field">
              <label>Mô tả mở đầu (EN)</label>
              <input
                value={section.intro?.en || ''}
                onChange={(e) => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, intro: { ...s.intro, en: e.target.value } } : s)))}
              />
            </div>
          </div>

          <div className="admin-subcard" style={{ background: '#ffffff' }}>
            <div className="admin-subcard-head">
              <h4>Các mục bên trong ({(section.items || []).length})</h4>
              <button
                type="button"
                className="admin-btn sm"
                onClick={() => updateSections((list) => list.map((s, i) => (i === sIdx ? { ...s, items: [...(s.items || []), createEmptyItem()] } : s)))}
              >
                <Plus size={14} /> Thêm mục
              </button>
            </div>
            {(section.items || []).map((item, iIdx) => (
              <div className="admin-subcard" key={item.id || iIdx}>
                <div className="admin-subcard-head">
                  <strong>Mục #{iIdx + 1}: {item.title?.vi || item.title?.en}</strong>
                  <button
                    type="button"
                    className="admin-btn sm danger"
                    onClick={() => updateSections((list) => list.map((s, i) => (
                      i === sIdx ? { ...s, items: (s.items || []).filter((_, j) => j !== iIdx) } : s
                    )))}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label>Tiêu đề mục (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={item.title?.vi || ''}
                        placeholder="VI"
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, title: { ...it.title, vi: e.target.value } } : it)) } : s
                        )))}
                      />
                      <input
                        value={item.title?.en || ''}
                        placeholder="EN"
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, title: { ...it.title, en: e.target.value } } : it)) } : s
                        )))}
                      />
                    </div>
                  </div>
                  <div className="admin-field">
                    <label>Phụ đề / Thời gian (VI / EN)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={item.subtitle?.vi || ''}
                        placeholder="VI"
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, subtitle: { ...it.subtitle, vi: e.target.value } } : it)) } : s
                        )))}
                      />
                      <input
                        value={item.subtitle?.en || ''}
                        placeholder="EN"
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, subtitle: { ...it.subtitle, en: e.target.value } } : it)) } : s
                        )))}
                      />
                    </div>
                  </div>
                  <div className="admin-field">
                    <label>Nội dung (VI)</label>
                    <textarea
                      value={item.description?.vi || ''}
                      onChange={(e) => updateSections((list) => list.map((s, i) => (
                        i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, description: { ...it.description, vi: e.target.value } } : it)) } : s
                      )))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Nội dung (EN)</label>
                    <textarea
                      value={item.description?.en || ''}
                      onChange={(e) => updateSections((list) => list.map((s, i) => (
                        i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, description: { ...it.description, en: e.target.value } } : it)) } : s
                      )))}
                    />
                  </div>
                  <div className="admin-field">
                    <label>Nhãn Badge (VI / EN) & Màu thẻ</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                      <input
                        value={item.badge?.vi || ''}
                        placeholder="Badge VI"
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, badge: { ...it.badge, vi: e.target.value } } : it)) } : s
                        )))}
                      />
                      <input
                        value={item.badge?.en || ''}
                        placeholder="Badge EN"
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, badge: { ...it.badge, en: e.target.value } } : it)) } : s
                        )))}
                      />
                      <select
                        value={item.tone || ''}
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, tone: e.target.value } : it)) } : s
                        )))}
                      >
                        <option value="">Mặc định</option>
                        <option value="purple">Accent chính</option>
                        <option value="lilac">Accent nhạt</option>
                        <option value="dark">Nền tối</option>
                      </select>
                    </div>
                  </div>
                  <div className="admin-field">
                    <label>Link đính kèm (URL & Nhãn nút)</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <input
                        value={item.linkHref || ''}
                        placeholder="https://..."
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? { ...s, items: s.items.map((it, j) => (j === iIdx ? { ...it, linkHref: e.target.value } : it)) } : s
                        )))}
                      />
                      <input
                        value={item.linkLabel?.vi || ''}
                        placeholder="Xem thêm"
                        onChange={(e) => updateSections((list) => list.map((s, i) => (
                          i === sIdx ? {
                            ...s,
                            items: s.items.map((it, j) => (
                              j === iIdx ? { ...it, linkLabel: { vi: e.target.value, en: e.target.value } } : it
                            )),
                          } : s
                        )))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="admin-footer-bar">
        <button type="button" className="admin-btn primary" disabled={busy} onClick={onSave}>
          <Save size={16} /> Lưu các phần tùy chỉnh
        </button>
      </div>
    </section>
  );
}
