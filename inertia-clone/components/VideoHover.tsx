'use client';
import { useEffect, useRef } from 'react';

export default function VideoHover({ src }: { src: string }) {
  const v = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = v.current!;
    const p = matchMedia('(hover:fine)');
    const enter = () => { if (p.matches) { el.muted = true; el.play().catch(()=>{}); } };
    const leave = () => { if (p.matches) { el.pause(); el.currentTime = 0; } };
    const parent = el.parentElement!;
    parent.addEventListener('mouseenter', enter);
    parent.addEventListener('mouseleave', leave);
    return () => { parent.removeEventListener('mouseenter', enter); parent.removeEventListener('mouseleave', leave); };
  }, []);

  return <video ref={v} preload="none" playsInline muted src={src} />;
}
