import { ArrowLeft, Thermometer, Sun, Droplets, Ruler, Check, X, Sprout } from 'lucide-react';
import { PLANTS, GROWERS } from '../data';

interface Props {
  plantId: number;
  savedPlants: number[];
  onBack: () => void;
  onSavePlant: (plantId: number) => void;
}

function matchStyle(score: number) {
  if (score >= 90) return { background: '#EAF3DE', color: '#27500A' };
  if (score >= 80) return { background: '#FDF6EE', color: '#3B6E44', border: '1px solid #C8D8C0' };
  return { background: '#F5F5F0', color: '#7A6A58' };
}

const fitItems = [
  { key: 'climate', icon: Thermometer, label: 'Climate\nFit' },
  { key: 'sunlight', icon: Sun, label: 'Sunlight\nFit' },
  { key: 'care', icon: Droplets, label: 'Care\nFit' },
  { key: 'space', icon: Ruler, label: 'Space\nFit' },
];

export default function PlantProfileScreen({ plantId, savedPlants, onBack, onSavePlant }: Props) {
  const plant = PLANTS.find((p) => p.id === plantId) || PLANTS[0];
  const grower = GROWERS[plant.grower];
  const isSaved = savedPlants.includes(plant.id);

  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      {/* Back */}
      <div
        onClick={onBack}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, color: '#7A6A58',
          fontSize: 13, cursor: 'pointer', padding: '16px 16px 0',
        }}
      >
        <ArrowLeft size={18} strokeWidth={1.5} />
        <span>Back to results</span>
      </div>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(160deg, #2d4a1e, #4a6a2a)',
        height: 180,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        margin: '12px 16px 0', borderRadius: 8,
      }}>
        <Sprout size={48} strokeWidth={1.5} color="rgba(255,255,255,0.8)" />
      </div>

      <div style={{ padding: '20px 16px 0' }}>
        {/* Name + badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, color: '#1a1a1a' }}>
            {plant.name}
          </h2>
          <span style={{
            fontSize: 12, fontWeight: 500, padding: '3px 10px', borderRadius: 4,
            ...matchStyle(plant.score),
          }}>
            {plant.score}%
          </span>
        </div>
        <p style={{ fontSize: 12, color: '#7A6A58', marginBottom: 20 }}>{plant.matchLabel}</p>

        {/* Fit strip */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {fitItems.map(({ key, icon: Icon, label }) => {
            const fit = plant.fitScores[key as keyof typeof plant.fitScores];
            return (
              <div key={key} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
                padding: '10px 10px', flex: 1, minWidth: 70,
              }}>
                <Icon size={16} strokeWidth={1.5} color="#7A6A58" />
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: fit === 'green' ? '#3B6E44' : '#E8A020',
                }} />
                <span style={{ fontSize: 10, color: '#7A6A58', textAlign: 'center', lineHeight: 1.3, whiteSpace: 'pre-line' }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Why it matches */}
        <div style={{
          background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
          padding: 16, marginBottom: 16,
        }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: '#7A6A58', fontWeight: 500, marginBottom: 10,
          }}>
            Why it matches your space
          </p>
          <p style={{ fontSize: 13, color: '#3a3028', lineHeight: 1.7 }}>{plant.why}</p>
        </div>

        {/* Plant details */}
        <div style={{
          background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
          padding: 16, marginBottom: 16,
        }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: '#7A6A58', fontWeight: 500, marginBottom: 10,
          }}>
            Plant details
          </p>
          {[
            ['Difficulty', plant.difficulty],
            ['Water', plant.water],
            ['Sunlight', plant.sunlight],
            ['Pot Size', plant.potSize],
            ['Growth', plant.growth],
            ['Lifespan', plant.lifespan],
          ].map(([k, v], i, arr) => (
            <div key={k} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '11px 0',
              borderBottom: i < arr.length - 1 ? '1px solid #F0E8E0' : 'none',
            }}>
              <span style={{ fontSize: 13, color: '#7A6A58' }}>{k}</span>
              <span style={{ fontSize: 13, color: '#1a1a1a', fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* Care guide */}
        <div style={{
          background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
          padding: 16, marginBottom: 16,
        }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: '#7A6A58', fontWeight: 500, marginBottom: 10,
          }}>
            Care guide
          </p>
          <p style={{
            fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
            color: '#3B6E44', marginBottom: 6,
          }}>
            Do
          </p>
          {plant.dos.map((d) => (
            <div key={d} style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              padding: '8px 0', fontSize: 13, color: '#3a3028', lineHeight: 1.5,
            }}>
              <Check size={15} strokeWidth={2} color="#3B6E44" style={{ marginTop: 1, flexShrink: 0 }} />
              {d}
            </div>
          ))}
          <p style={{
            fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
            color: '#C8763A', margin: '12px 0 6px',
          }}>
            Don't
          </p>
          {plant.donts.map((d) => (
            <div key={d} style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              padding: '8px 0', fontSize: 13, color: '#3a3028', lineHeight: 1.5,
            }}>
              <X size={15} strokeWidth={2} color="#C8763A" style={{ marginTop: 1, flexShrink: 0 }} />
              {d}
            </div>
          ))}
        </div>
      </div>

      {/* Grower card */}
      <div style={{
        background: '#FAF0E0', borderLeft: '4px solid #C8763A',
        borderRadius: '0 8px 8px 0', padding: '18px 18px 18px 20px',
        margin: '0 16px 20px', position: 'relative',
      }}>
        {/* Decorative quote mark */}
        <div style={{
          fontFamily: 'Playfair Display, serif', fontSize: 48, color: '#E8D0B0',
          position: 'absolute', top: 8, left: 12, lineHeight: 1, userSelect: 'none',
          pointerEvents: 'none',
        }}>
          &ldquo;
        </div>
        <p style={{
          fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#C8763A', marginBottom: 10, fontWeight: 500,
        }}>
          Grown by
        </p>
        <p style={{
          fontFamily: 'Playfair Display, serif', fontSize: 17, fontWeight: 600,
          color: '#1a1a1a', marginBottom: 2,
        }}>
          {grower.name}
        </p>
        <p style={{ fontSize: 12, color: '#7A6A58', marginBottom: 12 }}>
          {grower.village} · {grower.years} years · {grower.specialty}
        </p>
        <p style={{
          fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
          fontSize: 14, color: '#3a3028', lineHeight: 1.7,
          paddingLeft: 4, position: 'relative', zIndex: 1,
        }}>
          {grower.quote}
        </p>
      </div>

      {/* CTAs */}
      <div style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          onClick={() => onSavePlant(plant.id)}
          style={{
            background: isSaved ? '#3B6E44' : 'transparent',
            color: isSaved ? '#fff' : '#3B6E44',
            border: '1px solid #3B6E44', borderRadius: 8,
            padding: '13px 20px', fontSize: 14,
            fontFamily: 'Inter, sans-serif', cursor: 'pointer', width: '100%',
          }}
        >
          {isSaved ? 'Saved to Wishlist' : 'Save Plant'}
        </button>
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: '#25D366', color: '#fff', border: 'none', borderRadius: 8,
            padding: '14px 20px', fontSize: 14, fontFamily: 'Inter, sans-serif',
            cursor: 'pointer', width: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center', gap: 8,
            textDecoration: 'none',
          }}
        >
          Contact Nursery on WhatsApp
        </a>
      </div>
    </div>
  );
}
