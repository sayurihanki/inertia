'use client';
export default function LinkArrow({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="link-arrow" href={href}>
      <span className="ico"><img src="/icons/arrow.svg" alt="" /></span>
      {children}
    </a>
  );
}
