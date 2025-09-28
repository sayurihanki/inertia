import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Band from '@/components/Band';
import TitleWrap from '@/components/TitleWrap';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />

      {/* BAND */}
      <Band text="featured projects — nike — lego — spotify — adidas —" />

      {/* WORK / CARDS */}
      <section id="work" className="container" style={{paddingTop:'var(--grid-margin)'}}>
        <div className="cards">
          <ProjectCard nb="01" title="Puma Running" subtitle="Fast RB" img="/media/card-01.svg" video="/media/card-01.mp4" />
          <ProjectCard nb="02" title="LV x Nike" subtitle="Dream Now" img="/media/card-02.svg" video="/media/card-02.mp4" />
          <ProjectCard nb="03" title="TCL" subtitle="Immersive Worlds" img="/media/card-03.svg" />
          <ProjectCard nb="04" title="LEGO" subtitle="Play in Motion" img="/media/card-04.svg" />
        </div>
      </section>

      {/* TITLES + TEXT REVEALS */}
      <TitleWrap lines={['Ideas', 'In Motion']} />
      <Reveal>
        <p>Explore our latest research, creative experiments, and studio news.</p>
      </Reveal>

      {/* INSIGHTS TEASER (simple static) */}
      <section id="insights" className="container" style={{marginTop:'8svh'}}>
        <div className="grid" style={{gridTemplateColumns:'1.2fr .8fr', alignItems:'start'}}>
          <img src="/media/insights-main.svg" alt="" />
          <div>
            <div className="small upper" style={{marginBottom:'1svh'}}>( awards )</div>
            <a className="link-arrow" href="#">
              <span className="ico"><img src="/icons/arrow.svg" alt=""/></span>
              Toblerone (Platinum Award) — A New Dimension of Storytelling
            </a>
            <div className="hr" style={{margin:'2svh 0'}}></div>
            <div className="small upper" style={{marginBottom:'1svh'}}>( news )</div>
            <a className="link-arrow" href="#">
              <span className="ico"><img src="/icons/arrow.svg" alt=""/></span>
              Gemma Garman Steps Up as Executive Producer at Inertia Studios
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}