// Footer.js
import React from 'react';
import './Footer.css';

const LINKS = ['Home','About','Skills','Projects','Experience','Services','Contact'];

export default function Footer() {
  const nav = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'});
  return (
    <footer className="footer-hud">
      <div className="footer-grid">
        <div className="f-brand">
          <div className="f-logo">
            <span className="f-bracket">[</span>MA<span className="f-bracket">]</span>
          </div>
          <p>AI & Automation Engineer specializing in Machine Learning, Deep Learning, and Workflow Automation.</p>
          <div className="f-socials">
            {[
              ['https://www.linkedin.com/in/azizullah-sial-416990268/','ri-linkedin-box-fill'],
              ['https://github.com/azizullah12','ri-github-fill'],
              ['mailto:iammaharazizullahsial@gmail.com','ri-mail-fill'],
              ['https://api.whatsapp.com/send?phone=923199975615','ri-whatsapp-fill'],
            ].map(([href,icon],i) => <a key={i} href={href} target="_blank" rel="noreferrer" className="f-social"><i className={icon}/></a>)}
          </div>
        </div>
        <div className="f-nav">
          <h4 className="f-head mono">NAVIGATION</h4>
          {LINKS.map(l => <button key={l} className="f-link" onClick={() => nav(l)}><i className="ri-arrow-right-s-line"/>{l}</button>)}
        </div>
        <div className="f-contact">
          <h4 className="f-head mono">CONTACT</h4>
          <div className="f-info">
            <a href="tel:+923199975615"><i className="ri-phone-fill"/> +92 319 9975615</a>
            <a href="mailto:iammaharazizullahsial@gmail.com"><i className="ri-mail-fill"/> iammaharazizullahsial@gmail.com</a>
            <span><i className="ri-map-pin-fill"/> Islamabad, Pakistan</span>
          </div>
        </div>
      </div>
      <div className="f-bottom">
        <span className="mono" style={{color:'var(--text3)',fontSize:'1.2rem'}}>© 2025 MAHAR AZIZULLAH SIAL — ALL SYSTEMS OPERATIONAL</span>
        <span className="mono" style={{color:'var(--text3)',fontSize:'1.2rem'}}>DESIGNED &amp; BUILT WITH <i className="ri-heart-fill" style={{color:'var(--magenta)'}}/> </span>
      </div>
    </footer>
  );
}
