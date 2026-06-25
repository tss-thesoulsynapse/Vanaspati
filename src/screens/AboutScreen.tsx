import { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';

const items = [
  {
    title: 'Why Adopt Instead of Buy?',
    body: 'When you buy a plant from a store, you get a product. When you adopt through us, you get a plant with a history — who grew it, where, and under what conditions. This changes your relationship with the plant entirely.',
  },
  {
    title: 'How Matching Works',
    body: "Our recommendation engine takes your city's climate, your growing space, sunlight conditions, care commitment, and preferences to calculate compatibility. Every recommendation is based on horticultural research, not algorithms.",
  },
  {
    title: 'About Our Grower Network',
    body: 'Our growers are farmers and nursery owners from North 24 Parganas, West Bengal. They have been growing plants for decades, most of them without access to wider markets. This app gives them direct visibility — no middlemen.',
  },
];

interface Props {
  onBack: () => void;
}

export default function AboutScreen({ onBack }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ backgroundColor: '#FDF6EE', minHeight: '100%' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <div
          onClick={onBack}
          style={{
            display: 'flex', alignItems: 'center', gap: 6, color: '#7A6A58',
            fontSize: 13, cursor: 'pointer', paddingBottom: 16,
          }}
        >
          <ArrowLeft size={18} strokeWidth={1.5} />
          <span>Settings</span>
        </div>

        <h2 style={{
          fontFamily: 'Playfair Display, serif', fontSize: 22, lineHeight: 1.25,
          color: '#1a1a1a', marginBottom: 20,
        }}>
          About this App
        </h2>

        <div style={{ background: '#fff', border: '1px solid #E8DDD0', borderRadius: 8, padding: '0 16px' }}>
          {items.map((item, i) => (
            <div
              key={i}
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                padding: '16px 0',
                borderBottom: i < items.length - 1 ? '1px solid #F0E8E0' : 'none',
                cursor: 'pointer',
              }}
            >
              <div style={{
                fontSize: 14, color: '#1a1a1a', fontWeight: 500,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                {item.title}
                {open === i
                  ? <ChevronUp size={14} strokeWidth={1.5} color="#C8D0C0" />
                  : <ChevronDown size={14} strokeWidth={1.5} color="#C8D0C0" />
                }
              </div>
              {open === i && (
                <p style={{ fontSize: 13, color: '#7A6A58', lineHeight: 1.6, marginTop: 8 }}>
                  {item.body}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
