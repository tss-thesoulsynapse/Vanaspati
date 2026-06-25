import { FIELD_CARDS, GROWERS } from '../data';

export default function GalleryScreen() {
  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <p style={{
          fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#7A6A58', marginBottom: 6,
        }}>
          From the Field
        </p>
        <h2 style={{
          fontFamily: 'Playfair Display, serif', fontSize: 22, lineHeight: 1.25,
          color: '#1a1a1a', marginBottom: 6,
        }}>
          The people behind<br />your plants.
        </h2>
        <p style={{ color: '#7A6A58', fontSize: 13, lineHeight: 1.6, marginBottom: 24 }}>
          Every plant has a story. Here is who grows yours.
        </p>

        {FIELD_CARDS.map((fc, i) => (
          <div key={i} style={{
            background: '#fff', border: '1px solid #E8DDD0',
            borderRadius: 8, overflow: 'hidden', marginBottom: 14,
          }}>
            <div style={{
              height: 200,
              position: 'relative',
              display: 'flex', alignItems: 'flex-end', padding: 14,
            }}>
              <img
                src={fc.src}
                alt={fc.caption}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span style={{
                position: 'relative', zIndex: 1,
                fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.65)',
              }}>
                {fc.location}
              </span>
            </div>
            <div style={{ padding: '12px 14px' }}>
              <p style={{
                fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
                fontSize: 14, color: '#1a1a1a', lineHeight: 1.5,
              }}>
                {fc.caption}
              </p>
              {fc.grower && (
                <p style={{ fontSize: 12, color: '#7A6A58', marginTop: 6 }}>{fc.grower}</p>
              )}
            </div>
          </div>
        ))}

        {/* Placeholder card */}
        <div style={{
          background: '#FDF6EE', border: '1px solid #E8DDD0', borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: 120, textAlign: 'center', padding: 24, marginBottom: 14,
        }}>
          <p style={{
            fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
            fontSize: 14, color: '#7A6A58', lineHeight: 1.7,
          }}>
            More stories coming.<br />The field is still being photographed.
          </p>
        </div>

        {/* Grower cards */}
        <div style={{ borderTop: '1px solid #E8DDD0', marginTop: 24, paddingTop: 20 }}>
          <p style={{
            fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
            color: '#7A6A58', fontWeight: 500, marginBottom: 14,
          }}>
            Our Growers
          </p>
          {GROWERS.map((g) => (
            <div key={g.id} style={{
              background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
              padding: 16, marginBottom: 10,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', background: '#EAF3DE',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 500, color: '#3B6E44', flexShrink: 0,
                  overflow: 'hidden',
                }}>
                  {g.photo ? (
                    <img src={g.photo} alt={g.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    g.initials
                  )}
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 500, color: '#1a1a1a' }}>{g.name}</p>
                  <p style={{ fontSize: 12, color: '#7A6A58' }}>{g.village} · {g.years} yrs</p>
                </div>
              </div>
              <p style={{
                fontFamily: 'Playfair Display, serif', fontStyle: 'italic',
                fontSize: 13, color: '#3a3028', lineHeight: 1.6,
                borderLeft: '3px solid #E8D0B0', paddingLeft: 12,
              }}>
                {g.quote}
              </p>
            </div>
          ))}
        </div>
        <div style={{ height: 20 }} />
      </div>
    </div>
  );
}
