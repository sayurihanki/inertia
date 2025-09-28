'use client';
import { ScrollTrigger } from '@/lib/gsap';
import { useEffect } from 'react';

export default function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Refresh ScrollTrigger on route changes
    const handleRouteChange = () => {
      ScrollTrigger.refresh();
    };

    // Listen for route changes (Next.js 13+ app router)
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  return <>{children}</>;
}
