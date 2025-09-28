'use client';
import { gsap, useGSAP } from '@/lib/gsap';
import { useRef } from 'react';

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Set initial state
    gsap.set(logoRef.current, { y: -20, opacity: 0 });
    gsap.set(navRef.current?.querySelectorAll('a'), { y: -20, opacity: 0 });
    
    // Animate header elements
    tl.to(logoRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out'
    })
    .to(navRef.current?.querySelectorAll('a'), {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.1
    }, '-=0.4');
    
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      <a ref={logoRef} className="logo upper" href="#">inertia</a>
      <nav ref={navRef} className="nav">
        <a href="#work">work</a>
        <a href="#about">about</a>
        <a href="#capabilities">capabilities</a>
        <a href="#insights">insights</a>
        <a className="contact-cta" href="#contact">
          <img className="arrow" src="/icons/arrow.svg" alt="" />
          <span>contact</span>
        </a>
      </nav>
    </header>
  );
}
