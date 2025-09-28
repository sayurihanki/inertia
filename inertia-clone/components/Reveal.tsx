'use client';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useRef } from 'react';

export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    const kids = Array.from(el.children) as HTMLElement[];
    
    // Set initial state with more dramatic effect
    gsap.set(kids, { 
      yPercent: 120, 
      opacity: 0,
      scale: 0.95
    });
    
    ScrollTrigger.create({
      trigger: el, 
      start: 'top 80%', 
      once: true,
      onEnter: () => {
        el.classList.add('in');
        gsap.to(kids, { 
          yPercent: 0, 
          opacity: 1,
          scale: 1,
          duration: 1.2, 
          ease: 'power3.out', 
          stagger: 0.15,
          delay: 0.3
        });
      }
    });
  }, []);
  return <div ref={ref} className="reveal container">{children}</div>;
}
