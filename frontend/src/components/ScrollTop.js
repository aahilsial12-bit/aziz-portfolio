import React, { useState, useEffect } from 'react';

export default function ScrollTop() {
  const [v, setV] = useState(false);
  useEffect(() => {
    const fn = () => setV(window.scrollY > 500);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({top:0,behavior:'smooth'})}
      style={{
        position:'fixed',bottom:'3rem',right:'3rem',
        width:'4.8rem',height:'4.8rem',
        background:'rgba(0,245,255,0.08)',
        border:'1px solid rgba(0,245,255,0.4)',
        color:'var(--cyan)',fontSize:'2rem',
        display:'flex',alignItems:'center',justifyContent:'center',
        cursor:'pointer',zIndex:999,
        opacity: v ? 1 : 0,
        transform: v ? 'translateY(0)' : 'translateY(20px)',
        pointerEvents: v ? 'all' : 'none',
        transition:'all 0.4s ease',
        boxShadow: v ? 'var(--glow-cyan)' : 'none',
      }}
      aria-label="Scroll to top"
    >
      <i className="ri-arrow-up-line"/>
    </button>
  );
}
