import { PLANTS, NOT_RECOMMENDED } from '../data';
import { QAnswers } from './QuestionnaireScreen';
import { XCircle, Leaf } from 'lucide-react';

interface Props {
  answers: QAnswers;
  savedPlants: number[];
  onPlantTap: (plantId: number) => void;
  onSavePlant: (plantId: number) => void;
}

function matchStyle(score: number) {
  if (score >= 90) return { background: '#EAF3DE', color: '#27500A' };
  if (score >= 80) return { background: '#FDF6EE', color: '#3B6E44', border: '1px solid #C8D8C0' };
  return { background: '#F5F5F0', color: '#7A6A58' };
}

export default function ReportScreen({ answers, savedPlants, onPlantTap }: Props) {
  const locationLabel = answers.city || answers.climate || 'Kolkata';

  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <h2 style={{
          fontFamily: 'Playfair Display, serif', fontSize: 22, lineHeight: 1.25,
          color: '#1a1a1a', marginBottom: 6,
        }}>
          Your Plant Matches
        </h2>
        <p style={{ color: '#7A6A58', fontSize: 12, marginBottom: 20 }}>
          {locationLabel} · {answers.space || 'Apartment'} · {answers.sun || 'Indirect light'} · {answers.care || 'Minimal care'}
        </p>

        <p style={{
          fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#7A6A58', fontWeight: 500, marginBottom: 14,
        }}>
          Best matches for your space
        </p>

        {PLANTS.map((plant, i) => (
          <div
            key={plant.id}
            onClick={() => onPlantTap(plant.id)}
            style={{
              background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
              padding: '14px 16px', marginBottom: 10, cursor: 'pointer',
              display: 'flex', alignItems: 'flex-start', gap: 12,
            }}
          >
            {/* Plant icon */}
            <div style={{
              width: 44, height: 44, borderRadius: 6, background: '#EAF3DE',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <Leaf size={22} strokeWidth={1.5} color="#3B6E44" />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <p style={{
                  fontFamily: 'Playfair Display, serif', fontSize: 15, fontWeight: 600, color: '#1a1a1a',
                }}>
                  {plant.name}
                </p>
                <span style={{
                  fontSize: 12, fontWeight: 500, padding: '3px 10px', borderRadius: 4,
                  ...matchStyle(plant.score),
                }}>
                  {plant.matchLabel}
                </span>
              </div>

              {/* Match bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                <div style={{ flex: 1, height: 4, background: '#E8DDD0', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', background: '#3B6E44', borderRadius: 2, width: `${plant.score}%` }} />
                </div>
                <span style={{ fontSize: 12, color: '#7A6A58', minWidth: 28 }}>{plant.score}%</span>
              </div>

              <p style={{ fontSize: 12, color: '#7A6A58', lineHeight: 1.5 }}>{plant.reason}</p>
            </div>
          </div>
        ))}

        {/* Not recommended */}
        <div style={{
          background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
          padding: 16, marginTop: 20, marginBottom: 8,
        }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: '#7A6A58', fontWeight: 500, marginBottom: 12,
          }}>
            Not suited for your space
          </p>
          {NOT_RECOMMENDED.map((item, i) => (
            <div
              key={item.name}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0',
                borderBottom: i < NOT_RECOMMENDED.length - 1 ? '1px solid #F0E8E0' : 'none',
              }}
            >
              <XCircle size={14} strokeWidth={1.5} color="#C8763A" />
              <div>
                <div style={{ fontSize: 13, color: '#7A6A58', fontWeight: 500 }}>{item.name}</div>
                <div style={{ fontSize: 12, color: '#9A8A78' }}>{item.reason}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
