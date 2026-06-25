import { useState, useEffect, useRef } from 'react';
import { Leaf } from 'lucide-react';
import { LOADING_STEPS } from '../data';

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(25);
  const completedRef = useRef(false);

  useEffect(() => {
    if (completedRef.current) return;
    let s = 0;
    const iv = setInterval(() => {
      s += 1;
      if (s < LOADING_STEPS.length) {
        setStep(s);
        setProgress(Math.round(((s + 1) / LOADING_STEPS.length) * 100));
      } else {
        clearInterval(iv);
        setTimeout(() => {
          if (!completedRef.current) {
            completedRef.current = true;
            onComplete();
          }
        }, 400);
      }
    }, 800);
    return () => clearInterval(iv);
  }, [onComplete]);

  const current = LOADING_STEPS[step] || LOADING_STEPS[LOADING_STEPS.length - 1];

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: 600, padding: '40px 32px', textAlign: 'center',
      backgroundColor: '#FDF6EE',
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: '50%', background: '#EAF3DE',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28,
      }}>
        <Leaf size={26} strokeWidth={1.5} color="#3B6E44" />
      </div>

      <h2 style={{
        fontFamily: 'Playfair Display, serif', fontSize: 20, lineHeight: 1.25,
        color: '#1a1a1a', marginBottom: 8,
      }}>
        {current.text}
      </h2>
      <p style={{ color: '#7A6A58', fontSize: 13, marginBottom: 32 }}>
        {current.sub}
      </p>

      <div style={{ width: 200, height: 3, background: '#E8DDD0', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%', background: '#3B6E44', borderRadius: 2,
          width: `${progress}%`, transition: 'width 0.5s ease',
        }} />
      </div>
    </div>
  );
}
