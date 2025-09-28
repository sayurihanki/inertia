'use client';

export default function Footer() {
  return (
    <footer id="contact" className="footer container">
      <div className="cta-title">Ready to discuss your next project?</div>
      <div className="cols">
        <div className="col">
          <div className="small">Work with us</div>
          <a className="link-arrow" href="mailto:hello@weareinertia.com">
            <span className="ico"><img src="/icons/arrow.svg" alt=""/></span>
            hello@weareinertia.com
          </a>
          <div className="small" style={{marginTop:'1.1em'}}>Opening hours</div>
          <p>Mon–Fri · 9am–6pm</p>
        </div>
        <div className="col">
          <div className="small">Hello</div>
          <p>17 Willow Street, London, EC2A 4BH</p>
        </div>
        <div className="col">
          <div className="small">Social</div>
          <a href="#">Instagram</a><br/>
          <a href="#">LinkedIn</a><br/>
          <a href="#">Behance</a>
        </div>
        <div className="col">
          <div className="small">Other</div>
          <a href="#">Supplier T&amp;C&apos;s</a><br/>
          <a href="#">Privacy Policy</a><br/>
          <a href="#">Careers</a><br/><br/>
          <button className="backtop" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>
            <span className="square"><img src="/icons/arrow.svg" alt="" /></span> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
