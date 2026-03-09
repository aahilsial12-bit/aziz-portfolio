import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../App';
import './Admin.css';

const API = (token) => ({
  headers: { Authorization: `Bearer ${token}` }
});

const COLOR_OPTS = ['#00f5ff','#7c3aed','#a855f7','#f0047f','#06d6a0','#fbbf24','#f97316','#3b82f6'];
const TAG_OPTS = ['AI/ML','Automation','Computer Vision','Medical AI','Research','Full-Stack','Mobile','Chatbot','Other'];

const SKILL_CATS = [
  { key:'ai', label:'AI & Machine Learning', color:'#00f5ff' },
  { key:'automation', label:'Automation & Integration', color:'#a855f7' },
  { key:'development', label:'Full-Stack Dev', color:'#f0047f' },
  { key:'tools', label:'Tools & Databases', color:'#06d6a0' },
];

const EMPTY = { title:'', description:'', tag:'AI/ML', color:'#00f5ff', tech:'', codeLink:'', demoLink:'', videoLink:'', featured:true };

export default function AdminDashboard() {
  const { token, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState({ ai:[], automation:[], development:[], tools:[] });
  const [view, setView] = useState('list'); // list | form | skills
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbPreview, setThumbPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [msg, setMsg] = useState('');
  const [search, setSearch] = useState('');
  const [newSkill, setNewSkill] = useState({ name:'', icon:'', category:'ai' });
  const [addingSkill, setAddingSkill] = useState(false);
  const fileRef = useRef();

  const headers = API(token);

  const fetchProjects = async () => {
    try { const r = await axios.get('/api/admin/projects', headers); setProjects(r.data); }
    catch(e) { if(e.response?.status===401) logout(); }
  };

  const fetchSkills = async () => {
    try { const r = await axios.get('/api/admin/skills', headers); setSkills(r.data); }
    catch(e) { if(e.response?.status===401) logout(); }
  };

  useEffect(() => { fetchProjects(); fetchSkills(); }, []);

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.name.trim()) return;
    setAddingSkill(true);
    try {
      await axios.post(`/api/admin/skills/${newSkill.category}`, { name: newSkill.name.trim(), icon: newSkill.icon.trim() }, headers);
      flash('✓ Skill added');
      setNewSkill(s => ({ ...s, name:'', icon:'' }));
      fetchSkills();
    } catch(e) { flash('✗ ' + (e.response?.data?.error || 'Failed to add skill')); }
    setAddingSkill(false);
  };

  const handleDeleteSkill = async (category, skillName) => {
    if (!window.confirm(`Remove "${skillName}"?`)) return;
    try {
      await axios.delete(`/api/admin/skills/${category}/${encodeURIComponent(skillName)}`, headers);
      flash('✓ Skill removed');
      fetchSkills();
    } catch { flash('✗ Failed to remove skill'); }
  };

  const openNew = () => {
    setEditing(null); setForm(EMPTY); setThumbnail(null); setThumbPreview(''); setView('form');
  };
  const openEdit = (p) => {
    setEditing(p.id);
    setForm({ title:p.title, description:p.description, tag:p.tag, color:p.color,
      tech:p.tech?.join(', ')||'', codeLink:p.links?.code||'', demoLink:p.links?.demo||'', videoLink:p.links?.video||'', featured:p.featured });
    setThumbPreview(p.thumbnail ? `http://localhost:5000${p.thumbnail}` : '');
    setThumbnail(null); setView('form');
  };

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setThumbnail(f);
    setThumbPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => fd.append(k, v));
      if (thumbnail) fd.append('thumbnail', thumbnail);
      if (editing) {
        await axios.put(`/api/admin/projects/${editing}`, fd, { ...headers, headers:{...headers.headers,'Content-Type':'multipart/form-data'} });
        flash('✓ Project updated');
      } else {
        await axios.post('/api/admin/projects', fd, { ...headers, headers:{...headers.headers,'Content-Type':'multipart/form-data'} });
        flash('✓ Project created');
      }
      fetchProjects(); setView('list');
    } catch { flash('✗ Save failed'); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    setDeleting(id);
    try { await axios.delete(`/api/admin/projects/${id}`, headers); fetchProjects(); flash('✓ Deleted'); }
    catch { flash('✗ Delete failed'); }
    setDeleting(null);
  };

  const toggleFeatured = async (id) => {
    try { await axios.patch(`/api/admin/projects/${id}/featured`, {}, headers); fetchProjects(); }
    catch {}
  };

  const filtered = projects.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.tag.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="admin-dash">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="asb-logo">
          <div className="asb-hex"><span>MA</span></div>
          <div><div className="asb-name">MAHAR AZIZULLAH SIAL</div><div className="asb-sub mono">ADMIN PANEL</div></div>
        </div>
        <nav className="asb-nav">
          <button className={`asb-item ${view==='list'?'active':''}`} onClick={() => setView('list')}>
            <i className="ri-folder-3-line"/> Projects
          </button>
          <button className="asb-item" onClick={openNew}>
            <i className="ri-add-circle-line"/> Add Project
          </button>
          <button className={`asb-item ${view==='skills'?'active':''}`} onClick={() => setView('skills')}>
            <i className="ri-code-s-slash-line"/> Skills
          </button>
        </nav>
        <div className="asb-footer">
          <Link to="/" className="asb-item"><i className="ri-eye-line"/> View Site</Link>
          <button className="asb-item asb-logout" onClick={logout}><i className="ri-logout-circle-line"/> Logout</button>
        </div>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {/* Topbar */}
        <div className="admin-topbar">
          <h1 className="admin-page-title">
            {view === 'list' ? 'PROJECT MANAGEMENT' : view === 'skills' ? 'SKILLS MANAGEMENT' : editing ? 'EDIT PROJECT' : 'NEW PROJECT'}
          </h1>
          <div className="topbar-right">
            {msg && <div className={`flash-msg ${msg.startsWith('✓')?'ok':'err'}`}>{msg}</div>}
            {view === 'list' && (
              <button className="btn-cyan-sm" onClick={openNew}>
                <i className="ri-add-line"/> ADD PROJECT
              </button>
            )}
            {view === 'form' && (
              <button className="btn-ghost-sm" onClick={() => setView('list')}>
                <i className="ri-arrow-left-line"/> BACK
              </button>
            )}
            {view === 'skills' && (
              <button className="btn-ghost-sm" onClick={() => setView('list')}>
                <i className="ri-arrow-left-line"/> BACK
              </button>
            )}
          </div>
        </div>

        {/* ── Project List ── */}
        {view === 'list' && (
          <div className="proj-list-view">
            <div className="list-controls">
              <div className="search-box">
                <i className="ri-search-line"/>
                <input placeholder="SEARCH PROJECTS..." value={search} onChange={e=>setSearch(e.target.value)}/>
              </div>
              <span className="mono" style={{color:'var(--text3)',fontSize:'1.2rem'}}>{filtered.length} PROJECT{filtered.length!==1?'S':''}</span>
            </div>

            <div className="proj-table-wrap">
              <table className="proj-table">
                <thead>
                  <tr>
                    <th>#</th><th>THUMBNAIL</th><th>TITLE</th><th>TAG</th>
                    <th>FEATURED</th><th>LINKS</th><th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} style={{'--pcolor':p.color}}>
                      <td className="mono" style={{color:'var(--pcolor)',opacity:0.7}}>{p.number}</td>
                      <td>
                        {p.thumbnail
                          ? <img src={`http://localhost:5000${p.thumbnail}`} alt="" className="table-thumb"/>
                          : <div className="table-thumb-empty"><i className="ri-image-line"/></div>}
                      </td>
                      <td>
                        <div className="table-title">{p.title}</div>
                        <div className="table-tech mono">{p.tech?.slice(0,3).join(' · ')}</div>
                      </td>
                      <td><span className="table-tag" style={{color:'var(--pcolor)',borderColor:'var(--pcolor)'}}>{p.tag}</span></td>
                      <td>
                        <button className={`featured-toggle ${p.featured?'on':''}`} onClick={()=>toggleFeatured(p.id)}>
                          <i className={p.featured?'ri-star-fill':'ri-star-line'}/>
                        </button>
                      </td>
                      <td>
                        <div className="link-badges">
                          {p.links?.video && <a href={p.links.video} target="_blank" rel="noreferrer" className="link-badge video"><i className="ri-play-fill"/></a>}
                          {p.links?.demo && <a href={p.links.demo} target="_blank" rel="noreferrer" className="link-badge demo"><i className="ri-external-link-line"/></a>}
                          {p.links?.code && <a href={p.links.code} target="_blank" rel="noreferrer" className="link-badge code"><i className="ri-github-fill"/></a>}
                        </div>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="tbl-btn edit" onClick={()=>openEdit(p)}><i className="ri-edit-line"/></button>
                          <button className="tbl-btn del" onClick={()=>handleDelete(p.id)} disabled={deleting===p.id}>
                            {deleting===p.id ? <span className="al-spinner"/> : <i className="ri-delete-bin-line"/>}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr><td colSpan="7" style={{textAlign:'center',padding:'4rem',color:'var(--text3)'}}>NO PROJECTS FOUND</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Project Form ── */}
        {view === 'form' && (
          <form className="proj-form" onSubmit={handleSubmit}>
            <div className="pf-grid">
              {/* Left column */}
              <div className="pf-col">
                <div className="pf-section">
                  <h3 className="pf-sec-title mono">BASIC INFO</h3>

                  <div className="pf-field">
                    <label className="pf-label mono">PROJECT TITLE *</label>
                    <input className="pf-input" placeholder="e.g. Social Media Automation" value={form.title}
                      onChange={e=>setForm(f=>({...f,title:e.target.value}))} required/>
                  </div>

                  <div className="pf-field">
                    <label className="pf-label mono">DESCRIPTION</label>
                    <textarea className="pf-input pf-textarea" placeholder="Describe the project..." rows="4"
                      value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/>
                  </div>

                  <div className="pf-row">
                    <div className="pf-field">
                      <label className="pf-label mono">TAG / CATEGORY</label>
                      <select className="pf-input pf-select" value={form.tag} onChange={e=>setForm(f=>({...f,tag:e.target.value}))}>
                        {TAG_OPTS.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="pf-field">
                      <label className="pf-label mono">ACCENT COLOR</label>
                      <div className="color-picker">
                        {COLOR_OPTS.map(c => (
                          <button type="button" key={c} className={`color-dot ${form.color===c?'selected':''}`}
                            style={{background:c}} onClick={()=>setForm(f=>({...f,color:c}))}/>
                        ))}
                        <input type="color" value={form.color} onChange={e=>setForm(f=>({...f,color:e.target.value}))} className="color-custom" title="Custom color"/>
                      </div>
                    </div>
                  </div>

                  <div className="pf-field">
                    <label className="pf-label mono">TECH STACK (comma separated)</label>
                    <input className="pf-input" placeholder="Python, TensorFlow, Docker..." value={form.tech}
                      onChange={e=>setForm(f=>({...f,tech:e.target.value}))}/>
                    {form.tech && (
                      <div className="tech-preview">
                        {form.tech.split(',').filter(t=>t.trim()).map(t => (
                          <span key={t} className="tech-prev-chip mono">{t.trim()}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pf-field">
                    <label className="pf-label pf-toggle-label">
                      <span className="mono">FEATURED ON HOMEPAGE</span>
                      <div className={`toggle ${form.featured?'on':''}`} onClick={()=>setForm(f=>({...f,featured:!f.featured}))}>
                        <div className="toggle-knob"/>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div className="pf-col">
                <div className="pf-section">
                  <h3 className="pf-sec-title mono">LINKS</h3>

                  <div className="pf-field">
                    <label className="pf-label mono"><i className="ri-play-circle-line"/> VIDEO URL</label>
                    <input className="pf-input" placeholder="https://youtube.com/..." value={form.videoLink}
                      onChange={e=>setForm(f=>({...f,videoLink:e.target.value}))}/>
                  </div>

                  <div className="pf-field">
                    <label className="pf-label mono"><i className="ri-external-link-line"/> LIVE DEMO URL</label>
                    <input className="pf-input" placeholder="https://..." value={form.demoLink}
                      onChange={e=>setForm(f=>({...f,demoLink:e.target.value}))}/>
                  </div>

                  <div className="pf-field">
                    <label className="pf-label mono"><i className="ri-github-fill"/> CODE / GITHUB URL</label>
                    <input className="pf-input" placeholder="https://github.com/..." value={form.codeLink}
                      onChange={e=>setForm(f=>({...f,codeLink:e.target.value}))}/>
                  </div>
                </div>

                <div className="pf-section">
                  <h3 className="pf-sec-title mono">THUMBNAIL IMAGE</h3>
                  <div className="thumb-upload-area" onClick={() => fileRef.current?.click()}>
                    {thumbPreview
                      ? <img src={thumbPreview} alt="preview" className="thumb-preview-img"/>
                      : <div className="thumb-placeholder">
                          <i className="ri-image-add-line"/>
                          <span>Click to upload image</span>
                          <span className="mono" style={{fontSize:'1.1rem',color:'var(--text3)'}}>JPEG, PNG, WEBP — MAX 5MB</span>
                        </div>
                    }
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{display:'none'}}/>
                  {thumbPreview && <button type="button" className="btn-ghost-sm" style={{marginTop:'1rem'}} onClick={()=>{setThumbnail(null);setThumbPreview('');}}>
                    <i className="ri-delete-bin-line"/> Remove Image
                  </button>}
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pf-actions">
              <button type="submit" className="btn-cyan-lg" disabled={saving}>
                {saving ? <><span className="al-spinner"/> SAVING...</> : editing ? <><i className="ri-save-line"/> UPDATE PROJECT</> : <><i className="ri-add-line"/> CREATE PROJECT</>}
              </button>
              <button type="button" className="btn-ghost-sm" onClick={() => setView('list')}>CANCEL</button>
            </div>
          </form>
        )}
        {/* ── Skills Management ── */}
        {view === 'skills' && (
          <div className="skills-admin-view">
            {/* Add Skill Form */}
            <div className="pf-section" style={{marginBottom:'2rem'}}>
              <h3 className="pf-sec-title mono">ADD NEW SKILL</h3>
              <form className="skill-add-form" onSubmit={handleAddSkill}>
                <div className="pf-row" style={{gap:'1.2rem',flexWrap:'wrap',alignItems:'flex-end'}}>
                  <div className="pf-field" style={{flex:'1 1 160px'}}>
                    <label className="pf-label mono">CATEGORY</label>
                    <select className="pf-input pf-select" value={newSkill.category} onChange={e=>setNewSkill(s=>({...s,category:e.target.value}))}>
                      {SKILL_CATS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="pf-field" style={{flex:'2 1 200px'}}>
                    <label className="pf-label mono">SKILL NAME *</label>
                    <input className="pf-input" placeholder="e.g. GHL, SAAS, CRM..." value={newSkill.name} onChange={e=>setNewSkill(s=>({...s,name:e.target.value}))} required/>
                  </div>
                  <div className="pf-field" style={{flex:'2 1 200px'}}>
                    <label className="pf-label mono">ICON URL (optional)</label>
                    <input className="pf-input" placeholder="https://img.icons8.com/..." value={newSkill.icon} onChange={e=>setNewSkill(s=>({...s,icon:e.target.value}))}/>
                  </div>
                  <div className="pf-field" style={{flex:'0 0 auto'}}>
                    <button type="submit" className="btn-cyan-sm" disabled={addingSkill} style={{marginTop:'0'}}>
                      {addingSkill ? <><span className="al-spinner"/> ADDING...</> : <><i className="ri-add-line"/> ADD SKILL</>}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Skills by Category */}
            {SKILL_CATS.map(cat => (
              <div className="pf-section" key={cat.key} style={{'--pcolor':cat.color,marginBottom:'1.5rem'}}>
                <h3 className="pf-sec-title mono" style={{color:cat.color}}>{cat.label.toUpperCase()}</h3>
                <div className="skill-chips-admin">
                  {(skills[cat.key]||[]).map(skill => (
                    <div className="skill-chip-admin" key={skill.name} style={{borderColor:cat.color+'55'}}>
                      {skill.icon && <img src={skill.icon} alt={skill.name} style={{width:'18px',height:'18px',objectFit:'contain'}} onError={e=>e.target.style.display='none'}/>}
                      <span className="mono" style={{fontSize:'1.2rem'}}>{skill.name}</span>
                      <button className="skill-del-btn" onClick={()=>handleDeleteSkill(cat.key, skill.name)} title="Remove skill">
                        <i className="ri-close-line"/>
                      </button>
                    </div>
                  ))}
                  {(skills[cat.key]||[]).length === 0 && (
                    <span style={{color:'var(--text3)',fontSize:'1.2rem',fontFamily:'var(--font-hud)'}}>No skills in this category yet</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
