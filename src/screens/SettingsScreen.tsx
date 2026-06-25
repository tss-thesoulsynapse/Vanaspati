import { Languages, Database, Shield, Info, ChevronRight } from 'lucide-react';

interface Props {
  onAbout: () => void;
}

const rows = [
  { icon: Languages, label: 'Language', sub: 'English' },
  { icon: Database, label: 'Offline Database', sub: 'Up to date' },
  { icon: Shield, label: 'Privacy', sub: '' },
];

export default function SettingsScreen({ onAbout }: Props) {
  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <h2 style={{
          fontFamily: 'Playfair Display, serif', fontSize: 22, lineHeight: 1.25,
          color: '#1a1a1a', marginBottom: 24,
        }}>
          Settings
        </h2>

        <div style={{
          background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8, padding: '0 16px',
        }}>
          {rows.map(({ icon: Icon, label, sub }, i) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 0',
              borderBottom: '1px solid #F0E8E0',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Icon size={18} strokeWidth={1.5} color="#7A6A58" />
                <div>
                  <p style={{ fontSize: 14, color: '#1a1a1a' }}>{label}</p>
                  {sub && <p style={{ fontSize: 12, color: '#7A6A58' }}>{sub}</p>}
                </div>
              </div>
              <ChevronRight size={16} strokeWidth={1.5} color="#C8D0C0" />
            </div>
          ))}

          {/* About row */}
          <div
            onClick={onAbout}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 0', cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Info size={18} strokeWidth={1.5} color="#7A6A58" />
              <p style={{ fontSize: 14, color: '#1a1a1a' }}>About this App</p>
            </div>
            <ChevronRight size={16} strokeWidth={1.5} color="#C8D0C0" />
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: 32, fontSize: 12, color: '#7A6A58' }}>
          Vanaspati · Version 1.0
        </p>
      </div>
    </div>
  );
}
