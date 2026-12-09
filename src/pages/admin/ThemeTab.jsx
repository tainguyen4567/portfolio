import { RotateCcw, Save } from 'lucide-react';
import { defaultTheme } from '../../data/defaultPortfolioData';

const themePresets = [
  {
    name: 'Indigo (Mặc định)',
    light: { ...defaultTheme.light },
    dark: { ...defaultTheme.dark },
  },
  {
    name: 'Ocean Blue',
    light: {
      ...defaultTheme.light,
      bg: '#f4f8fb',
      accent: '#0284c7',
      accentDark: '#0369a1',
      lilac: '#e0f2fe',
      lilacInk: '#0369a1',
      soft: '#eef6fc',
    },
    dark: {
      ...defaultTheme.dark,
      bg: '#0f172a',
      card: '#182236',
      line: '#2a3750',
      accent: '#38bdf8',
      accentDark: '#0ea5e9',
      lilac: '#1b2f4b',
      lilacInk: '#bae6fd',
      soft: '#1e293b',
    },
  },
  {
    name: 'Emerald Green',
    light: {
      ...defaultTheme.light,
      bg: '#f4f9f6',
      accent: '#059669',
      accentDark: '#047857',
      lilac: '#d1fae5',
      lilacInk: '#065f46',
      soft: '#ecfdf5',
    },
    dark: {
      ...defaultTheme.dark,
      bg: '#0f1c18',
      card: '#162822',
      line: '#274037',
      accent: '#34d399',
      accentDark: '#10b981',
      lilac: '#19382e',
      lilacInk: '#a7f3d0',
      soft: '#1b3029',
    },
  },
  {
    name: 'Crimson Red',
    light: {
      ...defaultTheme.light,
      bg: '#fbf5f5',
      accent: '#dc2626',
      accentDark: '#b91c1c',
      lilac: '#fee2e2',
      lilacInk: '#991b1b',
      soft: '#fef2f2',
    },
    dark: {
      ...defaultTheme.dark,
      bg: '#1c1215',
      card: '#27191d',
      line: '#452b32',
      accent: '#f87171',
      accentDark: '#ef4444',
      lilac: '#3c1e24',
      lilacInk: '#fecaca',
      soft: '#301b20',
    },
  },
  {
    name: 'Amber Gold',
    light: {
      ...defaultTheme.light,
      bg: '#fbf8f3',
      accent: '#d97706',
      accentDark: '#b45309',
      lilac: '#fef3c7',
      lilacInk: '#92400e',
      soft: '#fffbeb',
    },
    dark: {
      ...defaultTheme.dark,
      bg: '#1c1710',
      card: '#272017',
      line: '#443828',
      accent: '#fbbf24',
      accentDark: '#f59e0b',
      lilac: '#3a2d18',
      lilacInk: '#fde68a',
      soft: '#2e2517',
    },
  },
  {
    name: 'Minimal Mono',
    light: {
      ...defaultTheme.light,
      bg: '#f7f7f8',
      accent: '#18181b',
      accentDark: '#09090b',
      lilac: '#e4e4e7',
      lilacInk: '#27272a',
      soft: '#f4f4f5',
    },
    dark: {
      ...defaultTheme.dark,
      bg: '#111113',
      card: '#1a1a1e',
      line: '#2e2e35',
      accent: '#e4e4e7',
      accentDark: '#d4d4d8',
      lilac: '#27272d',
      lilacInk: '#f4f4f5',
      soft: '#202026',
    },
  },
];

const colorFields = [
  ['bg', 'Màu nền trang (--bg)'],
  ['card', 'Màu nền thẻ (--card)'],
  ['ink', 'Màu chữ chính (--ink)'],
  ['muted', 'Màu chữ phụ (--muted)'],
  ['line', 'Màu đường viền (--line)'],
  ['accent', 'Màu nhấn chính (--accent)'],
  ['accentDark', 'Màu nhấn khi hover'],
  ['lilac', 'Màu nhấn phụ (--lilac)'],
  ['lilacInk', 'Màu chữ trên nền phụ'],
  ['soft', 'Màu nền dịu (--soft)'],
];

export default function ThemeTab({ siteData, setSiteData, busy, onSave }) {
  const theme = siteData.theme || defaultTheme;

  const updateColor = (mode, key, value) => {
    setSiteData((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        [mode]: {
          ...prev.theme[mode],
          [key]: value,
        },
      },
    }));
  };

  const applyPreset = (preset) => {
    setSiteData((prev) => ({
      ...prev,
      theme: {
        ...prev.theme,
        light: { ...preset.light },
        dark: { ...preset.dark },
      },
    }));
  };

  const resetTheme = () => {
    setSiteData((prev) => ({
      ...prev,
      theme: {
        ...defaultTheme,
        light: { ...defaultTheme.light },
        dark: { ...defaultTheme.dark },
      },
    }));
  };

  return (
    <section className="admin-card admin-section-stack">
      <div className="admin-subcard-head">
        <h3>Màu sắc, Hiệu ứng & Giao diện mặc định</h3>
        <button type="button" className="admin-btn sm" onClick={resetTheme}>
          <RotateCcw size={14} /> Khôi phục màu mặc định
        </button>
      </div>

      <div className="admin-subcard">
        <div className="admin-subcard-head">
          <h4>Bộ màu chọn nhanh (1-click Presets)</h4>
        </div>
        <div className="admin-preset-row">
          {themePresets.map((preset) => (
            <button
              key={preset.name}
              type="button"
              className="admin-preset-btn"
              onClick={() => applyPreset(preset)}
            >
              <span className="admin-preset-swatch" style={{ background: preset.light.accent }} />
              <span className="admin-preset-swatch" style={{ background: preset.light.bg }} />
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-form-grid">
        <div className="admin-field">
          <label>Chế độ mặc định khi khách mới vào</label>
          <select
            value={theme.defaultMode || 'light'}
            onChange={(e) => setSiteData((prev) => ({ ...prev, theme: { ...prev.theme, defaultMode: e.target.value } }))}
          >
            <option value="light">Sáng (Light)</option>
            <option value="dark">Tối (Dark)</option>
          </select>
        </div>
        <div className="admin-field">
          <label>Ngôn ngữ mặc định khi khách mới vào</label>
          <select
            value={theme.defaultLanguage || 'en'}
            onChange={(e) => setSiteData((prev) => ({ ...prev, theme: { ...prev.theme, defaultLanguage: e.target.value } }))}
          >
            <option value="en">English (EN)</option>
            <option value="vi">Tiếng Việt (VI)</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
        <label className="admin-checkbox">
          <input
            type="checkbox"
            checked={theme.showAurora !== false}
            onChange={(e) => setSiteData((prev) => ({ ...prev, theme: { ...prev.theme, showAurora: e.target.checked } }))}
          />
          Hiệu ứng ánh sáng Aurora ở Hero
        </label>
        <label className="admin-checkbox">
          <input
            type="checkbox"
            checked={theme.showDotGrid !== false}
            onChange={(e) => setSiteData((prev) => ({ ...prev, theme: { ...prev.theme, showDotGrid: e.target.checked } }))}
          />
          Nền chấm lưới (Dot Grid)
        </label>
        <label className="admin-checkbox">
          <input
            type="checkbox"
            checked={theme.showClickSpark !== false}
            onChange={(e) => setSiteData((prev) => ({ ...prev, theme: { ...prev.theme, showClickSpark: e.target.checked } }))}
          />
          Hiệu ứng tia sáng khi click (ClickSpark)
        </label>
      </div>

      {['light', 'dark'].map((mode) => {
        const palette = theme[mode] || defaultTheme[mode];
        return (
          <div className="admin-subcard" key={mode}>
            <div className="admin-subcard-head">
              <h4>{mode === 'light' ? 'Bảng màu Chế độ Sáng (Light Mode)' : 'Bảng màu Chế độ Tối (Dark Mode)'}</h4>
            </div>
            <div className="admin-color-grid">
              {colorFields.map(([key, label]) => (
                <div className="admin-color-item" key={key}>
                  <label>{label}</label>
                  <div className="admin-color-input-row">
                    <input
                      type="color"
                      value={/^#[0-9a-fA-F]{6}$/.test(palette[key] || '') ? palette[key] : '#5b4fe8'}
                      onChange={(e) => updateColor(mode, key, e.target.value)}
                    />
                    <input
                      type="text"
                      value={palette[key] || ''}
                      onChange={(e) => updateColor(mode, key, e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div
              className="admin-theme-preview"
              style={{
                marginTop: 14,
                background: palette.bg,
                color: palette.ink,
                borderColor: palette.line,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div>
                  <span style={{ color: palette.accent, fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.08em' }}>PREVIEW ({mode.toUpperCase()})</span>
                  <h4>Nguyễn Tấn Tài</h4>
                  <p style={{ color: palette.muted }}>Đây là màu chữ phụ và thẻ card mẫu.</p>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span style={{ background: palette.lilac, color: palette.lilacInk, padding: '8px 14px', borderRadius: 999, fontWeight: 700, fontSize: '0.84rem' }}>
                    Tag mẫu
                  </span>
                  <span style={{ background: palette.accent, color: '#fff', padding: '8px 16px', borderRadius: 999, fontWeight: 700, fontSize: '0.84rem' }}>
                    Nút chính
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="admin-footer-bar">
        <button type="button" className="admin-btn primary" disabled={busy} onClick={onSave}>
          <Save size={16} /> Lưu màu sắc & giao diện
        </button>
      </div>
    </section>
  );
}
