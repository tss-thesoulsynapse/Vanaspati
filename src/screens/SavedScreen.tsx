import { Bookmark, Leaf } from 'lucide-react';
import { PLANTS, GROWERS } from '../data';

interface Props {
  savedPlants: number[];
  onPlantTap: (plantId: number) => void;
  onStartMatch: () => void;
}

export default function SavedScreen({ savedPlants, onPlantTap, onStartMatch }: Props) {
  const saved = PLANTS.filter((p) => savedPlants.includes(p.id));

  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <p style={{
          fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#7A6A58', marginBottom: 6,
        }}>
          Your Wishlist
        </p>
        <h2 style={{
          fontFamily: 'Playfair Display, serif', fontSize: 22, lineHeight: 1.25,
          color: '#1a1a1a', marginBottom: 20,
        }}>
          Saved Plants
        </h2>

        {saved.length === 0 ? (
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', padding: '60px 32px', textAlign: 'center', gap: 16,
          }}>
            <Bookmark size={48} strokeWidth={1} color="#C8D0C0" />
            <p style={{
              fontFamily: 'Playfair Display, serif', fontSize: 16,
              color: '#7A6A58', lineHeight: 1.6,
            }}>
              No saved plants yet.<br />Start your match to find your first one.
            </p>
            <button
              onClick={onStartMatch}
              style={{
                background: 'transparent', color: '#3B6E44',
                border: '1px solid #3B6E44', borderRadius: 8,
                padding: '13px 20px', fontSize: 14,
                fontFamily: 'Inter, sans-serif', cursor: 'pointer',
              }}
            >
              Find My Match
            </button>
          </div>
        ) : (
          saved.map((plant) => (
            <div
              key={plant.id}
              onClick={() => onPlantTap(plant.id)}
              style={{
                background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8,
                padding: '14px 16px', marginBottom: 10, cursor: 'pointer',
                display: 'flex', alignItems: 'flex-start', gap: 12,
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 6, background: '#EAF3DE',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Leaf size={22} strokeWidth={1.5} color="#3B6E44" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <p style={{
                    fontFamily: 'Playfair Display, serif', fontSize: 15,
                    fontWeight: 600, color: '#1a1a1a',
                  }}>
                    {plant.name}
                  </p>
                  <Bookmark size={16} strokeWidth={1.5} color="#3B6E44" fill="#3B6E44" />
                </div>
                <p style={{ fontSize: 12, color: '#7A6A58', marginTop: 4 }}>
                  {GROWERS[plant.grower].name} · {GROWERS[plant.grower].village}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
