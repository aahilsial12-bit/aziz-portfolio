import React, { useState, useEffect } from 'react';
import './sections.css';

const ROLES = ['AI & ML Engineer','Automation Architect','n8n Workflow Expert','Full-Stack Developer','Deep Learning Specialist'];

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const cur = ROLES[roleIdx];
    let t;
    if (!deleting && displayed.length < cur.length) t = setTimeout(() => setDisplayed(cur.slice(0,displayed.length+1)), 80);
    else if (!deleting && displayed.length === cur.length) t = setTimeout(() => setDeleting(true), 2000);
    else if (deleting && displayed.length > 0) t = setTimeout(() => setDisplayed(cur.slice(0,displayed.length-1)), 45);
    else { setDeleting(false); setRoleIdx(i => (i+1) % ROLES.length); }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx]);

  return (
    <section className="section hero-zone" id="home">
      {/* HUD frame corners */}
      <div className="hud-corner tl"/><div className="hud-corner tr"/>
      <div className="hud-corner bl"/><div className="hud-corner br"/>

      {/* Scan line */}
      <div className="scan-beam"/>

      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-status">
            <div className="status-dot"/>
            <span className="mono">SYSTEMS ONLINE // AVAILABLE FOR PROJECTS</span>
          </div>

          <h1 className="hero-h1">
            <span className="greeting mono">IDENTITY: CONFIRMED</span>
            <br/>
            <span className="hero-name">MAHAR<br/>AZIZULLAH<br/>SIAL</span>
          </h1>

          <div className="hero-role mono">
            <span className="role-bracket">[</span>
            <span className="role-type">{displayed}</span>
            <span className="cursor-blink">█</span>
            <span className="role-bracket">]</span>
          </div>

          <p className="hero-tagline">Turning complex problems into intelligent automated solutions through AI, ML & workflow engineering.</p>

          <div className="hero-actions">
            <button className="btn btn-cyan" onClick={() => document.getElementById('contact').scrollIntoView({behavior:'smooth'})}>
              <i className="ri-send-plane-fill"/> INITIATE CONTACT
            </button>
            <button className="btn btn-ghost" onClick={() => document.getElementById('projects').scrollIntoView({behavior:'smooth'})}>
              <i className="ri-folder-3-line"/> VIEW PROJECTS
            </button>
          </div>

          <div className="hero-socials">
            {[
              {href:'https://www.linkedin.com/in/azizullah-sial-416990268/',icon:'ri-linkedin-box-fill',label:'LinkedIn'},
              {href:'https://github.com/azizullah12',icon:'ri-github-fill',label:'GitHub'},
              {href:'mailto:iammaharazizullahsial@gmail.com',icon:'ri-mail-fill',label:'Email'},
              {href:'https://api.whatsapp.com/send?phone=923199975615',icon:'ri-whatsapp-fill',label:'WhatsApp'},
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-node" aria-label={s.label}>
                <i className={s.icon}/>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          {/* Holographic profile display */}
          <div className="holo-display">
            <div className="holo-ring r1"/>
            <div className="holo-ring r2"/>
            <div className="holo-ring r3"/>
            <div className="holo-img">
              <img src="./assets/images/profile.png" alt="Azizullah Sial" draggable="false"/>
              <div className="holo-scan"/>
            </div>
            <div className="holo-badge b1"><i className="ri-robot-2-line"/> AI/ML</div>
            <div className="holo-badge b2"><i className="ri-flow-chart"/> n8n</div>
            <div className="holo-badge b3"><i className="ri-code-s-slash-line"/> Dev</div>
          </div>

          {/* Stats HUD */}
          <div className="stats-hud">
            {[{n:'3+',l:'YRS EXP'},{n:'15+',l:'PROJECTS'},{n:'10K+',l:'EVT/DAY'},{n:'5+',l:'SERVICES'}].map((s,i) => (
              <div key={i} className="stat-node">
                <span className="stat-n">{s.n}</span>
                <span className="stat-l mono">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-probe" onClick={() => document.getElementById('about').scrollIntoView({behavior:'smooth'})}>
        <div className="probe-line"/>
        <span className="mono">SCROLL TO EXPLORE</span>
        <i className="ri-arrow-down-line"/>
      </div>
    </section>
  );
}
