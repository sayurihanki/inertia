'use client';
import { gsap, useGSAP } from '@/lib/gsap';
import { useRef } from 'react';

export default function Band({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    gsap.set(el.querySelectorAll('.inner'), { xPercent: 0 });
    gsap.to(el.querySelectorAll('.inner'), {
      xPercent: -100,
      duration: 25,
      ease: 'none',
      repeat: -1
    });
  }, []);

  return (
    <div ref={ref} className="band" aria-label="ticker">
      <div className="inner">{text}&nbsp;</div>
      <div className="inner" aria-hidden="true">{text}&nbsp;</div>
    </div>
  );
}
