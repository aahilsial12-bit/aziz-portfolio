import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../App';
import './Admin.css';

export default function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await axios.post('/api/admin/login', form);
      login(res.data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="admin-login-page">
      {/* Starfield background */}
      <div className="al-bg">
        {Array.from({length:60}).map((_,i) => (
          <div key={i} className="al-star" style={{left:Math.random()*100+'%',top:Math.random()*100+'%',width:Math.random()*2+0.5+'px',height:Math.random()*2+0.5+'px',opacity:Math.random()*0.5+0.1,animationDuration:(Math.random()*4+2)+'s',animationDelay:Math.random()*6+'s'}} />
        ))}
      </div>

      <div className="al-card">
        <div className="al-header">
          <div className="al-icon">
            <i className="ri-shield-keyhole-line"/>
          </div>
          <h1 className="al-title">ADMIN ACCESS</h1>
          <p className="al-sub mono">SECURE PORTAL — AUTHORIZED PERSONNEL ONLY</p>
        </div>

        <form className="al-form" onSubmit={handleSubmit}>
          <div className="al-field">
            <label className="al-label mono">USERNAME</label>
            <div className="al-input-wrap">
              <i className="ri-user-line"/>
              <input
                type="text" placeholder="Enter username"
                value={form.username}
                onChange={e => setForm(f=>({...f,username:e.target.value}))}
                required
              />
            </div>
          </div>

          <div className="al-field">
            <label className="al-label mono">PASSWORD</label>
            <div className="al-input-wrap">
              <i className="ri-lock-line"/>
              <input
                type="password" placeholder="Enter password"
                value={form.password}
                onChange={e => setForm(f=>({...f,password:e.target.value}))}
                required
              />
            </div>
          </div>

          {error && (
            <div className="al-error">
              <i className="ri-error-warning-line"/> {error}
            </div>
          )}

          <button type="submit" className="al-btn" disabled={loading}>
            {loading ? <><span className="al-spinner"/> AUTHENTICATING...</> : <><i className="ri-login-circle-line"/> ACCESS SYSTEM</>}
          </button>
        </form>

        <a href="/" className="al-back">
          <i className="ri-arrow-left-line"/> RETURN TO PORTFOLIO
        </a>
      </div>
    </div>
  );
}
