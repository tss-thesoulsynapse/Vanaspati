import { useState, useEffect } from 'react';
import { GROWERS, GALLERY_PHOTOS } from '../data';

interface Props {
  onFindMatch: () => void;
}

export default function HomeScreen({ onFindMatch }: Props) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % GALLERY_PHOTOS.length);
        setTransitioning(false);
      }, 600);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      {/* Hero gallery */}
      <div style={{ position: 'relative', height: 260, overflow: 'hidden', background: '#2d3a2e' }}>
        {GALLERY_PHOTOS.map((photo, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: i === current ? (transitioning ? 0 : 1) : 0,
              transition: 'opacity 1.2s ease',
            }}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
                background: 'linear-gradient(transparent, rgba(0,0,0,0.65))',
              }}
            />
            <div style={{ position: 'absolute', bottom: 16, left: 18, right: 18, color: '#fff' }}>
              <p style={{
                fontFamily: 'Inter, sans-serif', fontSize: 10, letterSpacing: '0.12em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: 4,
              }}>
                {photo.location}
              </p>
              <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 13, lineHeight: 1.5 }}>
                {photo.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Slide dots */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', padding: '10px 0 0' }}>
        {GALLERY_PHOTOS.map((_, i) => (
          <div
            key={i}
            style={{
              width: 5, height: 5, borderRadius: '50%',
              background: i === current ? '#3B6E44' : '#C8D8C0',
              transition: 'background 0.3s',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: '24px 20px 20px' }}>
        <h1 style={{
          fontFamily: 'Playfair Display, serif', fontSize: 28, lineHeight: 1.25,
          color: '#1a1a1a', marginBottom: 4,
        }}>
          Vanaspati
        </h1>
        <p style={{
          fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 16,
          color: '#7A6A58', marginBottom: 20,
        }}>
          The right plant matters.
        </p>
        <p style={{ color: '#7A6A58', fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>
          Find plants that fit your home before bringing them into it. Because the right plant matters.
        </p>
        <button
          onClick={onFindMatch}
          style={{
            background: '#3B6E44', color: '#fff', border: 'none', borderRadius: 8,
            padding: '14px 20px', fontSize: 15, fontFamily: 'Playfair Display, serif',
            cursor: 'pointer', width: '100%', letterSpacing: '0.01em',
          }}
        >
          Find My Match
        </button>
        <p style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: '#7A6A58' }}>
          No account needed. Free to use.
        </p>
      </div>

      {/* Grower strip */}
      <div style={{ borderTop: '1px solid #E8DDD0', margin: '0 20px', padding: '20px 0' }}>
        <p style={{
          fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#7A6A58', fontWeight: 500, marginBottom: 12,
        }}>
          Our Growers
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {GROWERS.slice(0, 2).map((g) => (
            <div
              key={g.id}
              style={{
                background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
                padding: 16, display: 'flex', alignItems: 'center', gap: 12,
              }}
            >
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
          ))}
        </div>
      </div>
    </div>
  );
}
