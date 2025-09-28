'use client';
import { gsap, useGSAP } from '@/lib/gsap';
import { useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const strapRef = useRef<HTMLParagraphElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Set initial states
    gsap.set(titleRef.current?.querySelectorAll('br'), { opacity: 0 });
    gsap.set(strapRef.current, { y: 50, opacity: 0 });
    gsap.set(mediaRef.current, { y: 100, opacity: 0, scale: 0.9 });
    
    // Create staggered animation
    tl.to(titleRef.current?.querySelectorAll('br'), {
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out'
    })
    .to(strapRef.current, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.5')
    .to(mediaRef.current, {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=0.3');
    
  }, []);

  return (
    <section ref={heroRef} className="hero container">
      <h1 ref={titleRef} className="title">
        Helping Brands<br/>
        Move the World<br/>
        Forward
      </h1>
      <p ref={strapRef} className="strap">
        From CGI product films to viral 3D billboards, we pioneer 3D Imagery &amp; Motion Design that redefines visual storytelling.
      </p>
      <div ref={mediaRef} className="hero-media">
        <div className="frame">
          <img src="/media/hero.svg" alt="Hero" />
        </div>
      </div>
    </section>
  );
}
