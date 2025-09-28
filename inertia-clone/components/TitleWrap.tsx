'use client';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { useRef } from 'react';

export default function TitleWrap({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    const openElements = el.querySelectorAll('.open');
    const closeElements = el.querySelectorAll('.close');
    
    // Set initial state
    gsap.set(openElements, { yPercent: 100, opacity: 0 });
    gsap.set(closeElements, { yPercent: 100, opacity: 0 });
    
    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        el.classList.add('in');
        
        // Animate parentheses with different timing
        gsap.to(openElements, {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.1
        });
        
        gsap.to(closeElements, {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.1,
          delay: 0.2
        });
      }
    });
  }, []);

  return (
    <div ref={ref} className="title-wrap container">
      {lines.map((ln, i) => (
        <span className="line" key={i}>
          <span className="open">(</span>{ln}<span className="close">)</span>
        </span>
      ))}
    </div>
  );
}
