// AboutSection.js
import React from 'react';
import './sections.css';

export function AboutSection() {
  return (
    <section className="section about-zone" id="about">
      <div className="hud-corner tl"/><div className="hud-corner br"/>
      <div className="sec-label"><span>ABOUT</span></div>
      <div className="about-grid">
        <div className="about-img-wrap">
          <div className="about-img-frame">
            <img src="./assets/images/profile2.png" alt="Azizullah" draggable="false"/>
            <div className="about-scan"/>
          </div>
          <div className="about-id-card">
            <div className="id-label mono">[ IDENTITY ]</div>
            <div className="id-name">MAHAR AZIZULLAH SIAL</div>
            <div className="id-role">AI &amp; AUTOMATION ENG.</div>
          </div>
        </div>
        <div className="about-content">
          <h2 className="about-title">INNOVATION THROUGH<br/><span className="hl">AUTOMATION</span></h2>
          <p className="about-text">I specialize in the design and delivery of <strong>intelligent, AI-driven and automated solutions</strong>, combining expertise in Machine Learning, Deep Learning, and workflow automation.</p>
          <p className="about-text">I develop and optimize predictive models using Python, TensorFlow, and modern AI frameworks. My expertise in <strong>n8n automation</strong> enables end-to-end workflow integration of APIs, data pipelines, and AI systems.</p>
          <div className="about-data-grid">
            {[
              {icon:'ri-mail-line',key:'EMAIL',val:<a href="mailto:iammaharazizullahsial@gmail.com">iammaharazizullahsial@gmail.com</a>},
              {icon:'ri-phone-line',key:'PHONE',val:<a href="tel:+923199975615">+92 319 9975615</a>},
              {icon:'ri-map-pin-line',key:'LOCATION',val:'Islamabad, Pakistan'},
              {icon:'ri-graduation-cap-line',key:'EDUCATION',val:'BS Software Engineering'},
            ].map(d => (
              <div className="data-cell" key={d.key}>
                <i className={d.icon}/>
                <div><div className="data-key mono">{d.key}</div><div className="data-val">{d.val}</div></div>
              </div>
            ))}
          </div>
          <button className="btn btn-cyan" style={{alignSelf:'flex-start'}} onClick={() => document.getElementById('contact').scrollIntoView({behavior:'smooth'})}>
            <i className="ri-arrow-right-line"/> CONTACT ME
          </button>
        </div>
      </div>
    </section>
  );
}
export default AboutSection;
