import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  CITIES, CLIMATE_ZONES, SOIL_TYPES, SPACE_OPTIONS,
  SUNLIGHT_OPTIONS, CARE_OPTIONS, PLANT_PREFS,
} from '../data';

export interface QAnswers {
  city: string;
  climate: string;
  soil: string;
  space: string;
  sun: string;
  care: string;
  prefs: string[];
}

interface Props {
  onBack: () => void;
  onSubmit: (answers: QAnswers) => void;
}

const sectionHead: React.CSSProperties = {
  fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
  color: '#7A6A58', marginBottom: 12, fontWeight: 500,
};

const divider: React.CSSProperties = {
  border: 'none', borderTop: '1px solid #E8DDD0', margin: '28px 0',
};

function RadioRow({
  label, sub, selected, onClick,
}: { label: string; sub?: string; selected: boolean; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
        borderBottom: '1px solid #F0E8E0', cursor: 'pointer',
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: '50%',
        border: `1.5px solid ${selected ? '#3B6E44' : '#C8D0C0'}`,
        background: selected ? '#3B6E44' : 'transparent',
        flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.2s',
      }}>
        {selected && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />}
      </div>
      <div>
        <div style={{ fontSize: 14, color: '#1a1a1a', lineHeight: 1.4 }}>{label}</div>
        {sub && <div style={{ fontSize: 12, color: '#7A6A58', marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );
}

function Chip({
  label, selected, onClick,
}: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <span
      onClick={onClick}
      style={{
        display: 'inline-block', padding: '7px 14px',
        border: `1px solid ${selected ? '#3B6E44' : '#C8D0C0'}`,
        borderRadius: 20, fontSize: 13, color: selected ? '#fff' : '#3a3028',
        background: selected ? '#3B6E44' : 'transparent',
        cursor: 'pointer', margin: 4, transition: 'all 0.2s',
      }}
    >
      {label}
    </span>
  );
}

export default function QuestionnaireScreen({ onBack, onSubmit }: Props) {
  const [q, setQ] = useState<QAnswers>({
    city: '', climate: '', soil: '', space: '', sun: '', care: '', prefs: [],
  });
  const [showClimate, setShowClimate] = useState(false);
  const [search, setSearch] = useState('');

  const filteredCities = search
    ? CITIES.filter((c) => c.toLowerCase().includes(search.toLowerCase()))
    : CITIES;

  const togglePref = (p: string) => {
    setQ((prev) => ({
      ...prev,
      prefs: prev.prefs.includes(p)
        ? prev.prefs.filter((x) => x !== p)
        : [...prev.prefs, p],
    }));
  };

  const canSubmit = (q.city || q.climate) && q.space && q.sun && q.care;

  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      <div style={{ padding: '16px 20px 0' }}>
        {/* Back */}
        <div
          onClick={onBack}
          style={{
            display: 'flex', alignItems: 'center', gap: 6, color: '#7A6A58',
            fontSize: 13, cursor: 'pointer', paddingBottom: 12,
          }}
        >
          <ArrowLeft size={18} strokeWidth={1.5} />
          <span>Back</span>
        </div>

        <h2 style={{
          fontFamily: 'Playfair Display, serif', fontSize: 22, lineHeight: 1.25,
          color: '#1a1a1a', marginBottom: 6,
        }}>
          Find Your Match
        </h2>
        <p style={{ color: '#7A6A58', fontSize: 13, lineHeight: 1.6, marginBottom: 24 }}>
          Tell us about your space and we'll find plants that truly belong there.
        </p>

        {/* City */}
        <div style={{ marginBottom: 28 }}>
          <p style={sectionHead}>Where are you growing?</p>
          <input
            style={{
              width: '100%', padding: '12px 14px', border: '1px solid #C8D0C0',
              borderRadius: 8, fontSize: 14, fontFamily: 'Inter, sans-serif',
              background: '#fff', color: '#1a1a1a', outline: 'none', marginBottom: 10,
            }}
            placeholder="Search your city..."
            value={q.city || search}
            onChange={(e) => {
              setSearch(e.target.value);
              setQ((prev) => ({ ...prev, city: '' }));
            }}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {filteredCities.map((c) => (
              <Chip
                key={c}
                label={c}
                selected={q.city === c}
                onClick={() => { setQ((prev) => ({ ...prev, city: c, climate: '' })); setSearch(''); }}
              />
            ))}
          </div>
          <p
            onClick={() => setShowClimate(!showClimate)}
            style={{ fontSize: 12, color: '#C8763A', cursor: 'pointer', marginTop: 6 }}
          >
            Can't find your city? Select your climate instead →
          </p>

          {showClimate && (
            <div style={{ marginTop: 12 }}>
              <p style={{ ...sectionHead, marginBottom: 8 }}>Climate zone</p>
              {CLIMATE_ZONES.map((c) => (
                <RadioRow
                  key={c}
                  label={c}
                  selected={q.climate === c}
                  onClick={() => setQ((prev) => ({ ...prev, climate: c, city: '' }))}
                />
              ))}
              <p style={{ ...sectionHead, margin: '16px 0 8px' }}>
                Soil type{' '}
                <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0, fontSize: 11 }}>
                  (optional)
                </span>
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {SOIL_TYPES.map((s) => (
                  <Chip
                    key={s}
                    label={s}
                    selected={q.soil === s}
                    onClick={() => setQ((prev) => ({ ...prev, soil: s }))}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <hr style={divider} />

        {/* Space */}
        <div style={{ marginBottom: 28 }}>
          <p style={sectionHead}>What is your growing space?</p>
          {SPACE_OPTIONS.map((opt) => (
            <RadioRow
              key={opt}
              label={opt}
              selected={q.space === opt}
              onClick={() => setQ((prev) => ({ ...prev, space: opt }))}
            />
          ))}
        </div>

        <hr style={divider} />

        {/* Sunlight */}
        <div style={{ marginBottom: 28 }}>
          <p style={sectionHead}>How much sunlight does your space get?</p>
          {SUNLIGHT_OPTIONS.map((opt) => (
            <RadioRow
              key={opt.label}
              label={opt.label}
              sub={opt.desc}
              selected={q.sun === opt.label}
              onClick={() => setQ((prev) => ({ ...prev, sun: opt.label }))}
            />
          ))}
        </div>

        <hr style={divider} />

        {/* Care */}
        <div style={{ marginBottom: 28 }}>
          <p style={sectionHead}>How much time can you give a plant?</p>
          {CARE_OPTIONS.map((opt) => (
            <RadioRow
              key={opt}
              label={opt}
              selected={q.care === opt}
              onClick={() => setQ((prev) => ({ ...prev, care: opt }))}
            />
          ))}
        </div>

        <hr style={divider} />

        {/* Preferences */}
        <div style={{ marginBottom: 28 }}>
          <p style={sectionHead}>What are you looking for?</p>
          <p style={{ color: '#7A6A58', fontSize: 12, marginBottom: 10 }}>Select one or more</p>
          <div>
            {PLANT_PREFS.map((p) => (
              <Chip
                key={p}
                label={p}
                selected={q.prefs.includes(p)}
                onClick={() => togglePref(p)}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => canSubmit && onSubmit(q)}
          disabled={!canSubmit}
          style={{
            background: canSubmit ? '#3B6E44' : '#C8D0C0',
            color: '#fff', border: 'none', borderRadius: 8,
            padding: '14px 20px', fontSize: 15, fontFamily: 'Playfair Display, serif',
            cursor: canSubmit ? 'pointer' : 'not-allowed', width: '100%',
            letterSpacing: '0.01em',
          }}
        >
          Find My Plants
        </button>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
