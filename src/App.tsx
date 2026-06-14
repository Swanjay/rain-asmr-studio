import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { CloudRain, Sparkles, Layers, Shuffle, RotateCcw, Copy, Check, ChevronDown, ChevronUp, Droplets } from 'lucide-react';
import type { TabMode, GeneratorConfig, GeneratedPrompt } from './lib/types';
import { PRESETS, MOODS, VISUAL_STYLES, RAIN_INTENSITIES, TIMES, CAMERA_SHOTS, LIGHTINGS, DURATIONS, ASPECT_RATIOS, ENGINES, SOUNDS, DETAILS, REFINEMENTS } from './lib/options';
import { generatePrompt, generateVariations, randomizeConfig } from './lib/generator';
import './index.css';

// ===== Rain Animation =====
function RainAnimation() {
  const drops = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 1.5 + Math.random() * 2,
      opacity: 0.2 + Math.random() * 0.5,
      height: 15 + Math.random() * 25,
    })), []);

  return (
    <div className="rain-container">
      {drops.map(d => (
        <span key={d.id} className="rain-drop" style={{
          left: `${d.left}%`, animationDelay: `${d.delay}s`,
          animationDuration: `${d.duration}s`, opacity: d.opacity,
          height: `${d.height}px`,
        }} />
      ))}
    </div>
  );
}

// ===== Toast =====
function Toast({ message, type, visible }: { message: string; type: 'success' | 'error'; visible: boolean }) {
  return (
    <div className={`toast ${type} ${visible ? 'show' : ''}`}>
      {type === 'success' ? <Check size={14} /> : null} {message}
    </div>
  );
}

// ===== Select Field =====
function SelectField({ label, value, onChange, options, placeholder }: {
  label: string; value: string; onChange: (v: string) => void;
  options: { value: string; label: string }[]; placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold flex items-center gap-1.5">
        {label}
      </label>
      <select className="select-field" value={value} onChange={e => onChange(e.target.value)}>
        <option value="">{placeholder || `Pilih ${label}...`}</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

// ===== Chip Toggle =====
function ChipToggle({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button className={`chip ${active ? 'active' : ''}`} onClick={onClick} type="button">
      {label}
    </button>
  );
}

// ===== Collapsible Section (mobile-friendly) =====
function Section({ title, icon, count, defaultOpen = true, children }: {
  title: string; icon: React.ReactNode; count?: number; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="glass p-4 sm:p-5 space-y-3">
      <button className="w-full flex items-center justify-between cursor-pointer bg-transparent border-none text-inherit" onClick={() => setOpen(!open)}>
        <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold flex items-center gap-2">
          {icon} {title} {count !== undefined && <span className="text-[var(--color-accent)]">{count} dipilih</span>}
        </span>
        {open ? <ChevronUp size={14} className="text-[var(--color-text-muted)]" /> : <ChevronDown size={14} className="text-[var(--color-text-muted)]" />}
      </button>
      {open && <div className="space-y-3 animate-fadeIn">{children}</div>}
    </div>
  );
}

// ===== Output Panel =====
function OutputPanel({ prompts, onCopy }: { prompts: GeneratedPrompt[]; onCopy: (text: string) => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    onCopy(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (prompts.length === 0) return null;

  return (
    <div className="glass p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold flex items-center gap-2">
          <Sparkles size={14} className="text-[var(--color-accent)]" /> Hasil Prompt ({prompts.length})
        </span>
      </div>
      <div className="space-y-4">
        {prompts.map((p, i) => (
          <div key={p.id} className="relative group">
            <div className="flex items-start justify-between gap-3">
              <pre className="output-panel flex-1 m-0 bg-transparent">{p.text}</pre>
              <button
                className="copy-btn shrink-0"
                onClick={() => handleCopy(p.text, p.id)}
              >
                {copiedId === p.id ? <><Check size={12} className="text-[var(--color-success)]" /> Copied!</> : <><Copy size={12} /> Copy #{i + 1}</>}
              </button>
            </div>
            {i < prompts.length - 1 && <div className="h-px bg-[var(--color-border)] mt-4" />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== Main App =====
export default function App() {
  const [tab, setTab] = useState<TabMode>('creator');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error'; visible: boolean }>({ message: '', type: 'success', visible: false });
  const [prompts, setPrompts] = useState<GeneratedPrompt[]>([]);
  const [config, setConfig] = useState<GeneratorConfig>({
    preset: null, mood: '', visualStyle: '', rainIntensity: '', timeOfDay: '',
    cameraShot: '', lighting: '', duration: '15s', aspectRatio: '16:9',
    outputEngine: 'kling', sounds: [], details: [], refinements: [],
  });

  const outputRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000);
  }, []);

  const updateConfig = useCallback((patch: Partial<GeneratorConfig>) => {
    setConfig(prev => ({ ...prev, ...patch }));
  }, []);

  const toggleArrayItem = useCallback((field: 'sounds' | 'details' | 'refinements', value: string) => {
    setConfig(prev => {
      const arr = prev[field];
      return {
        ...prev,
        [field]: arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value],
      };
    });
  }, []);

  const applyPreset = useCallback((preset: typeof PRESETS[0]) => {
    setConfig(prev => ({
      ...prev,
      preset: preset.id,
      ...preset.config,
    }));
    showToast(`Preset "${preset.name}" diterapkan! ✨`);
  }, [showToast]);

  const handleGenerate = useCallback(async () => {
    if (!config.mood && !config.visualStyle && !config.rainIntensity) {
      showToast('Pilih minimal satu opsi dulu ya! 🎯', 'error');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // simulate generation time
    const prompt = generatePrompt(config);
    setPrompts([{ id: crypto.randomUUID(), text: prompt, engine: config.outputEngine, timestamp: Date.now() }]);
    setLoading(false);
    showToast('Prompt berhasil di-generate! 🎉');
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  }, [config, showToast]);

  const handleVariations = useCallback(async () => {
    if (!config.mood && !config.visualStyle && !config.rainIntensity) {
      showToast('Pilih minimal satu opsi dulu ya! 🎯', 'error');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const vars = generateVariations(config, 5);
    setPrompts(vars);
    setLoading(false);
    showToast('5 variasi berhasil di-generate! 🎉');
    setTimeout(() => outputRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  }, [config, showToast]);

  const handleRandomize = useCallback(() => {
    const randomized = randomizeConfig();
    setConfig(randomized);
    setPrompts([]);
    showToast('Config di-randomize! 🎲');
  }, [showToast]);

  const handleReset = useCallback(() => {
    setConfig({
      preset: null, mood: '', visualStyle: '', rainIntensity: '', timeOfDay: '',
      cameraShot: '', lighting: '', duration: '15s', aspectRatio: '16:9',
      outputEngine: 'kling', sounds: [], details: [], refinements: [],
    });
    setPrompts([]);
    showToast('Reset selesai! 🔄');
  }, [showToast]);

  const handleCopy = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Prompt copied to clipboard! 📋');
    }).catch(() => {
      showToast('Gagal copy, coba manual ya', 'error');
    });
  }, [showToast]);

  const selectedSounds = config.sounds.length;
  const selectedDetails = config.details.length;

  return (
    <div className="relative min-h-screen">
      <RainAnimation />
      <Toast message={toast.message} type={toast.type} visible={toast.visible} />

      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center glow">
                <CloudRain size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                  Rain ASMR <span className="gradient-text">Prompt Studio</span>
                </h1>
                <p className="text-[11px] text-[var(--color-text-muted)] hidden sm:block">
                  Generator prompt video Rain ASMR untuk content creator
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center px-3 py-1 rounded-md border border-[var(--color-accent)]/40 text-[var(--color-accent)] text-xs font-semibold">
              <Droplets size={12} className="mr-1" /> v2.0
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6 space-y-5 pb-32">
          {/* Hero */}
          <section className="glass p-5 sm:p-6 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
              Buat prompt hujan yang <span className="gradient-text">cinematic & loopable</span>
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              Pilih opsi → generate → copy → upload. Cocok untuk Kling, Veo, Runway, Pika, Seedance, Luma, Leonardo Motion, PixVerse, Hailuo, dan Sora.
            </p>
            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)] w-fit">
              {(['simple', 'creator', 'pro'] as TabMode[]).map(t => (
                <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                  {t === 'simple' ? '⚡ Simple' : t === 'creator' ? '🎨 Creator' : '🚀 Pro'}
                </button>
              ))}
            </div>
          </section>

          {/* Presets */}
          <Section title="Preset Siap Klik" icon={<Sparkles size={14} className="text-[var(--color-accent)]" />} count={PRESETS.length}>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map(p => (
                <button
                  key={p.id}
                  className={`chip ${config.preset === p.id ? 'active' : ''}`}
                  onClick={() => applyPreset(p)}
                >
                  {p.icon} {p.name}
                </button>
              ))}
            </div>
          </Section>

          {/* Creator / Pro Config */}
          {(tab === 'creator' || tab === 'pro') && (
            <Section title="Konfigurasi Detail" icon={<SlidersIcon />} defaultOpen={true}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 section-grid">
                <SelectField label="Mood" value={config.mood} onChange={v => updateConfig({ mood: v })} options={MOODS} placeholder="Pilih mood..." />
                <SelectField label="Visual Style" value={config.visualStyle} onChange={v => updateConfig({ visualStyle: v })} options={VISUAL_STYLES} placeholder="Pilih style visual..." />
                <SelectField label="Intensitas Hujan" value={config.rainIntensity} onChange={v => updateConfig({ rainIntensity: v })} options={RAIN_INTENSITIES} placeholder="Pilih intensitas..." />
                <SelectField label="Waktu" value={config.timeOfDay} onChange={v => updateConfig({ timeOfDay: v })} options={TIMES} placeholder="Pilih waktu..." />
                <SelectField label="Camera Shot" value={config.cameraShot} onChange={v => updateConfig({ cameraShot: v })} options={CAMERA_SHOTS} placeholder="Pilih angle kamera..." />
                <SelectField label="Lighting" value={config.lighting} onChange={v => updateConfig({ lighting: v })} options={LIGHTINGS} placeholder="Pilih pencahayaan..." />
                {tab === 'pro' && (
                  <>
                    <SelectField label="Durasi" value={config.duration} onChange={v => updateConfig({ duration: v })} options={DURATIONS} placeholder="Pilih durasi..." />
                    <SelectField label="Aspect Ratio" value={config.aspectRatio} onChange={v => updateConfig({ aspectRatio: v })} options={ASPECT_RATIOS} placeholder="Pilih rasio..." />
                  </>
                )}
                <SelectField label="Output Engine" value={config.outputEngine} onChange={v => updateConfig({ outputEngine: v })} options={ENGINES} placeholder="Pilih engine..." />
              </div>
            </Section>
          )}

          {/* Sounds */}
          {(tab === 'creator' || tab === 'pro') && (
            <Section title="Suara ASMR" icon={<span>🎵</span>} count={selectedSounds} defaultOpen={tab === 'pro'}>
              <div className="flex flex-wrap gap-2">
                {SOUNDS.map(s => (
                  <ChipToggle key={s.value} label={s.label} active={config.sounds.includes(s.value)} onClick={() => toggleArrayItem('sounds', s.value)} />
                ))}
              </div>
            </Section>
          )}

          {/* Details */}
          {(tab === 'creator' || tab === 'pro') && (
            <Section title="Detail Tambahan" icon={<span>✨</span>} count={selectedDetails} defaultOpen={true}>
              <div className="flex flex-wrap gap-2">
                {DETAILS.map(d => (
                  <ChipToggle key={d.value} label={d.label} active={config.details.includes(d.value)} onClick={() => toggleArrayItem('details', d.value)} />
                ))}
              </div>
            </Section>
          )}

          {/* Refinements (Pro only) */}
          {tab === 'pro' && (
            <Section title="Refinement" icon={<span>🔧</span>} count={config.refinements.length} defaultOpen={false}>
              <div className="flex flex-wrap gap-2">
                {REFINEMENTS.map(r => (
                  <ChipToggle key={r.value} label={r.label} active={config.refinements.includes(r.value)} onClick={() => toggleArrayItem('refinements', r.value)} />
                ))}
              </div>
            </Section>
          )}

          {/* Simple mode quick actions */}
          {tab === 'simple' && (
            <Section title="Quick Generate" icon={<Sparkles size={14} className="text-[var(--color-accent)]" />}>
              <p className="text-sm text-[var(--color-text-muted)]">
                Pilih salah satu preset di atas, lalu klik <strong className="text-[var(--color-text)]">Generate Prompt</strong> di bawah. Atau klik <strong className="text-[var(--color-text)]">Randomize</strong> untuk hasil acak!
              </p>
            </Section>
          )}

          {/* Output */}
          <div ref={outputRef}>
            <OutputPanel prompts={prompts} onCopy={handleCopy} />
          </div>
        </main>

        {/* Sticky Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-20 bg-[var(--color-bg)]/80 backdrop-blur-xl border-t border-[var(--color-border)]">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-2">
            <button className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2" onClick={handleGenerate} disabled={loading}>
              {loading ? <span className="spinner" /> : <Sparkles size={16} />}
              Generate Prompt
            </button>
            <button className="btn-gradient px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2" onClick={handleVariations} disabled={loading} style={{ background: 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)' }}>
              {loading ? <span className="spinner" /> : <Layers size={16} />}
              5 Variasi
            </button>
            <button className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-hover)] transition-all flex items-center gap-2 cursor-pointer" onClick={handleRandomize}>
              <Shuffle size={16} /> Randomize
            </button>
            <button className="px-4 py-2.5 rounded-xl text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-all flex items-center gap-2 cursor-pointer bg-transparent border-none" onClick={handleReset}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline icon component
function SlidersIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-primary-light)]">
      <line x1="4" x2="4" y1="21" y2="14" /><line x1="4" x2="4" y1="10" y2="3" />
      <line x1="12" x2="12" y1="21" y2="12" /><line x1="12" x2="12" y1="8" y2="3" />
      <line x1="20" x2="20" y1="21" y2="16" /><line x1="20" x2="20" y1="12" y2="3" />
      <line x1="1" x2="7" y1="14" y2="14" /><line x1="9" x2="15" y1="8" y2="8" />
      <line x1="17" x2="23" y1="16" y2="16" />
    </svg>
  );
}
