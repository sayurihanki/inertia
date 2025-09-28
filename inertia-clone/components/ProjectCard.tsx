'use client';
import { gsap, useGSAP } from '@/lib/gsap';
import { useRef } from 'react';
import VideoHover from './VideoHover';

export default function ProjectCard({
  nb, title, subtitle, img, video, href='#'
}: {
  nb: string; title: string; subtitle: string; img: string; video?: string; href?: string;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const card = cardRef.current;
    const media = mediaRef.current;
    const meta = metaRef.current;
    
    if (!card || !media || !meta) return;

    const handleMouseEnter = () => {
      gsap.to(media, {
        scale: 1.05,
        duration: 0.6,
        ease: 'power2.out'
      });
      gsap.to(meta, {
        y: -5,
        duration: 0.4,
        ease: 'power2.out'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(media, {
        scale: 1,
        duration: 0.6,
        ease: 'power2.out'
      });
      gsap.to(meta, {
        y: 0,
        duration: 0.4,
        ease: 'power2.out'
      });
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <a ref={cardRef} className="card" href={href}>
      <div ref={mediaRef} className="media">
        <img src={img} alt="" loading="lazy" />
        {video && <VideoHover src={video} />}
      </div>
      <div ref={metaRef} className="meta">
        <div className="title" data-nb={nb}>{title}</div>
        <div className="subtitle small">{subtitle}</div>
      </div>
    </a>
  );
}
