import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './sections.css';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SKILLS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const SKILL_CATS = [
  { key:'ai', label:'AI & MACHINE LEARNING', icon:'ri-robot-2-line', color:'#00f5ff' },
  { key:'automation', label:'AUTOMATION & INTEGRATION', icon:'ri-flow-chart', color:'#a855f7' },
  { key:'development', label:'FULL-STACK DEV', icon:'ri-code-s-slash-line', color:'#f0047f' },
  { key:'tools', label:'TOOLS & DATABASES', icon:'ri-database-2-line', color:'#06d6a0' },
];
const FALLBACK_SKILLS = {
  ai:[{name:'Python'},{name:'TensorFlow'},{name:'PyTorch'},{name:'OpenCV'},{name:'NLP'},{name:'Deep Learning'},{name:'Scikit-learn'},{name:'Data Science'}],
  automation:[{name:'n8n'},{name:'REST APIs'},{name:'Webhooks'},{name:'Docker'},{name:'OAuth 2.0'},{name:'Zapier'},{name:'GHL'},{name:'SAAS'},{name:'CRM'}],
  development:[{name:'React'},{name:'Node.js'},{name:'JavaScript'},{name:'Django'},{name:'Flask'},{name:'PHP'},{name:'HTML5'},{name:'CSS3'}],
  tools:[{name:'MongoDB'},{name:'PostgreSQL'},{name:'MySQL'},{name:'Git'},{name:'AWS'},{name:'Firebase'},{name:'Docker'},{name:'Flutter'}],
};
export function SkillsSection() {
  const [skills, setSkills] = useState(FALLBACK_SKILLS);
  useEffect(() => { axios.get('/api/skills').then(r => setSkills(r.data)).catch(()=>{}); }, []);
  return (
    <section className="section skills-zone" id="skills">
      <div className="hud-corner tl"/><div className="hud-corner br"/>
      <div className="sec-label"><span>SKILLS</span></div>
      <h2 className="sec-heading">TECH <span className="hl">ARSENAL</span></h2>
      <div className="skills-grid">
        {SKILL_CATS.map(cat => (
          <div className="skill-panel" key={cat.key} style={{'--pcolor':cat.color}}>
            <div className="sp-header">
              <div className="sp-icon"><i className={cat.icon}/></div>
              <span className="sp-title">{cat.label}</span>
            </div>
            <div className="skill-chips">
              {(skills[cat.key]||[]).map(s => (
                <div className="skill-chip" key={s.name}>
                  {s.icon && <img src={s.icon} alt={s.name} onError={e=>e.target.style.display='none'}/>}
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PROJECTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
export function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  useEffect(() => { axios.get('/api/projects').then(r => setProjects(r.data)).catch(()=>{}); }, []);
  return (
    <section className="section projects-zone" id="projects">
      <div className="hud-corner tl"/><div className="hud-corner br"/>
      <div className="sec-label"><span>PROJECTS</span></div>
      <h2 className="sec-heading">FEATURED <span className="hl2">MISSIONS</span></h2>
      <div className="projects-grid">
        {projects.map(p => {
          const rgb = hexToRgb(p.color || '#00f5ff');
          return (
            <div className="proj-card" key={p.id} style={{'--pcolor':p.color||'#00f5ff','--pr':rgb.split(',')[0],'--pg':rgb.split(',')[1],'--pb':rgb.split(',')[2]}}>
              {p.thumbnail && <img src={`http://localhost:5000${p.thumbnail}`} alt={p.title} className="proj-thumb"/>}
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <span className="proj-num">{p.number}</span>
                <span className="proj-tag mono">{p.tag}</span>
              </div>
              <h3 className="proj-title">{p.title}</h3>
              <p className="proj-desc">{p.description}</p>
              <div className="proj-tech">{p.tech?.map(t => <span key={t} className="proj-tech-badge">{t}</span>)}</div>
              <div className="proj-links">
                {p.links?.video && <a href={p.links.video} target="_blank" rel="noreferrer" className="proj-link"><i className="ri-play-circle-line"/> VIDEO</a>}
                {p.links?.demo && <a href={p.links.demo} target="_blank" rel="noreferrer" className="proj-link"><i className="ri-external-link-line"/> DEMO</a>}
                {p.links?.code && <a href={p.links.code} target="_blank" rel="noreferrer" className="proj-link"><i className="ri-github-fill"/> CODE</a>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EXPERIENCE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export function ExperienceSection() {
  const [data, setData] = useState({ experience:[], education:[] });
  const [tab, setTab] = useState('experience');
  useEffect(() => { axios.get('/api/experience').then(r=>setData(r.data)).catch(()=>{}); }, []);
  const items = tab==='experience' ? data.experience : data.education;
  return (
    <section className="section experience-zone" id="experience">
      <div className="hud-corner tl"/><div className="hud-corner br"/>
      <div className="sec-label"><span>JOURNEY</span></div>
      <h2 className="sec-heading">MY <span className="hl">TIMELINE</span></h2>
      <div className="exp-tabs">
        <button className={`exp-tab ${tab==='experience'?'active':''}`} onClick={()=>setTab('experience')}><i className="ri-briefcase-4-line"/>EXPERIENCE</button>
        <button className={`exp-tab ${tab==='education'?'active':''}`} onClick={()=>setTab('education')}><i className="ri-graduation-cap-line"/>EDUCATION</button>
      </div>
      <div className="timeline">
        {items.map((item,i) => (
          <div key={item.id} className={`tl-item ${i%2===0?'left':'right'}`}>
            <div className="tl-dot"/>
            <div className="tl-card">
              <div className="tl-meta">
                <span className="tl-org mono">{tab==='experience'?item.company:item.institution}</span>
                <span className="tl-period mono">{item.period}</span>
              </div>
              <h3 className="tl-role">{tab==='experience'?item.role:item.degree}</h3>
              <p className="tl-details">{item.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SERVICES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const SVCS = [
  {icon:'ri-robot-2-line',title:'AI & Machine Learning',color:'#00f5ff',tags:['Python','TensorFlow','NLP','Healthcare AI'],desc:'AI/ML solutions for healthcare, agriculture, and business intelligence. Expert in NLP, Data Science, and predictive analytics.'},
  {icon:'ri-code-s-slash-line',title:'Web & Mobile Dev',color:'#a855f7',tags:['React','Node.js','Django','Flutter'],desc:'Robust web and mobile applications with modern frameworks. From enterprise web apps to cross-platform mobile solutions.'},
  {icon:'ri-message-3-line',title:'Chatbot Development',color:'#f0047f',tags:['Python','n8n','WhatsApp API','Telegram'],desc:'Intelligent chatbots combining AI logic with n8n automation for customer support and lead generation.'},
  {icon:'ri-flow-chart',title:'Workflow Automation',color:'#06d6a0',tags:['n8n','REST APIs','Webhooks','Process Auto'],desc:'Powerful workflow automation using n8n, integrating APIs, databases, and automated processes.'},
  {icon:'ri-database-2-line',title:'Database & IoT',color:'#fbbf24',tags:['SQL','MongoDB','IoT','Smart Devices'],desc:'Database management and IoT solutions for smart devices and real-time automation.'},
  {icon:'ri-shield-check-line',title:'UI/UX & Security',color:'#f97316',tags:['UI/UX','UML','Cyber Security','Enterprise'],desc:'User-friendly designs and enterprise architecture with robust cyber security solutions.'},
];
function svcRgb(hex) {
  const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
export function ServicesSection() {
  return (
    <section className="section services-zone" id="services">
      <div className="hud-corner tl"/><div className="hud-corner br"/>
      <div className="sec-label"><span>SERVICES</span></div>
      <h2 className="sec-heading">WHAT I <span className="hl2">OFFER</span></h2>
      <div className="services-grid">
        {SVCS.map(s => {
          const rgb=svcRgb(s.color);
          return (
            <div className="svc-card" key={s.title} style={{'--scolor':s.color,'--sr':rgb.split(',')[0],'--sg':rgb.split(',')[1],'--sb':rgb.split(',')[2]}}>
              <div className="svc-icon-wrap"><i className={s.icon}/></div>
              <h3 className="svc-title">{s.title}</h3>
              <p className="svc-desc">{s.desc}</p>
              <div className="svc-tags">{s.tags.map(t=><span key={t} className="svc-tag mono">{t}</span>)}</div>
            </div>
          );
        })}
      </div>
      <div className="svc-cta">
        <h3>NEED EXPERT TECH SOLUTIONS?</h3>
        <p>AI & Automation Engineer with 3+ years of experience, ready to build innovative solutions for you.</p>
        <div className="svc-cta-btns">
          <a href="tel:+923199975615" className="btn btn-cyan"><i className="ri-phone-line"/> CALL NOW</a>
          <button className="btn btn-ghost" onClick={()=>document.getElementById('contact').scrollIntoView({behavior:'smooth'})}><i className="ri-mail-line"/> SEND MESSAGE</button>
        </div>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONTACT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export function ContactSection() {
  const [form, setForm] = useState({name:'',email:'',subject:'',message:''});
  const [status, setStatus] = useState('idle');
  const [msg, setMsg] = useState('');
  const handleChange = e => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const handleSubmit = async (e) => {
    e.preventDefault(); setStatus('loading');
    try {
      const r = await axios.post('/api/contact', form);
      setStatus('ok'); setMsg(r.data.message);
      setForm({name:'',email:'',subject:'',message:''});
    } catch(err) {
      setStatus('err'); setMsg(err.response?.data?.error||'Something went wrong');
    }
    setTimeout(() => setStatus('idle'), 5000);
  };
  return (
    <section className="section contact-zone" id="contact">
      <div className="hud-corner tl"/><div className="hud-corner br"/>
      <div className="sec-label"><span>CONTACT</span></div>
      <h2 className="sec-heading">LET'S <span className="hl">CONNECT</span></h2>
      <div className="contact-grid">
        <div className="contact-info">
          <h3>INITIATE TRANSMISSION</h3>
          <p>Ready to bring your AI and automation projects to life? Let's discuss how I can transform your ideas into intelligent systems.</p>
          <div className="c-items">
            {[
              {icon:'ri-mail-fill',key:'EMAIL',val:'iammaharazizullahsial@gmail.com',href:'mailto:iammaharazizullahsial@gmail.com'},
              {icon:'ri-phone-fill',key:'PHONE',val:'+92 319 9975615',href:'tel:+923199975615'},
              {icon:'ri-map-pin-fill',key:'LOCATION',val:'Islamabad, Pakistan',href:null},
            ].map(c => (
              <a key={c.key} href={c.href||undefined} className="c-item" style={c.href?{}:{pointerEvents:'none'}}>
                <div className="c-item-icon"><i className={c.icon}/></div>
                <div><div className="c-item-key mono">{c.key}</div><div className="c-item-val">{c.val}</div></div>
              </a>
            ))}
          </div>
          <div className="c-socials">
            {[
              {href:'https://www.linkedin.com/in/azizullah-sial-416990268/',icon:'ri-linkedin-box-fill'},
              {href:'https://github.com/azizullah12',icon:'ri-github-fill'},
              {href:'https://api.whatsapp.com/send?phone=923199975615',icon:'ri-whatsapp-fill'},
              {href:'mailto:iammaharazizullahsial@gmail.com',icon:'ri-mail-fill'},
            ].map((s,i) => <a key={i} href={s.href} target="_blank" rel="noreferrer" className="c-social"><i className={s.icon}/></a>)}
          </div>
        </div>
        <div className="contact-form-wrap">
          <form className="c-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="fg"><input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required/><i className="ri-user-line"/></div>
              <div className="fg"><input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} required/><i className="ri-mail-line"/></div>
            </div>
            <div className="fg"><input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required/><i className="ri-edit-line"/></div>
            <div className="fg"><textarea name="message" placeholder="Your Message" rows="6" value={form.message} onChange={handleChange} required/><i className="ri-message-3-line"/></div>
            {status==='ok' && <div className="form-alert ok"><i className="ri-check-line"/>{msg}</div>}
            {status==='err' && <div className="form-alert err"><i className="ri-error-warning-line"/>{msg}</div>}
            <button type="submit" className="btn btn-cyan submit-btn" disabled={status==='loading'}>
              {status==='loading' ? <><span className="btn-spinner"/> TRANSMITTING...</> : <><i className="ri-send-plane-fill"/> SEND MESSAGE</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
