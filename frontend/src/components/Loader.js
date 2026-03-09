import React, { useState, useEffect } from 'react';

const BOOT_LINES = [
  '> INITIALIZING NEURAL INTERFACE...',
  '> LOADING QUANTUM DRIVE SYSTEMS...',
  '> CALIBRATING HOLOGRAPHIC DISPLAY...',
  '> CONNECTING TO AZIZULLAH_SIAL.AI...',
  '> SYSTEMS ONLINE. WELCOME.',
];

export default function Loader() {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => setLines(l => [...l, line]), i * 360);
    });
    const int = setInterval(() => setProgress(p => Math.min(p + 2, 100)), 40);
    return () => clearInterval(int);
  }, []);

  return (
    <div style={{
      position:'fixed',inset:0,background:'#f0eeeb',
      display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
      zIndex:99999,fontFamily:"'Share Tech Mono', monospace",
    }}>
      {/* Spinning rings */}
      <div style={{position:'relative',width:120,height:120,marginBottom:40}}>
        <div style={{position:'absolute',inset:0,border:'1.5px solid #c0392b',borderTopColor:'transparent',borderRadius:'50%',animation:'spin 1s linear infinite'}}/>
        <div style={{position:'absolute',inset:12,border:'1.5px solid #b8860b',borderBottomColor:'transparent',borderRadius:'50%',animation:'spinRev 1.5s linear infinite'}}/>
        <div style={{position:'absolute',inset:24,border:'1.5px solid #1a1a1a',borderLeftColor:'transparent',borderRadius:'50%',animation:'spin 2s linear infinite'}}/>
        <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',color:'#c0392b',fontSize:'1.8rem',fontFamily:"'Rajdhani', sans-serif",fontWeight:700}}>MA</div>
      </div>

      {/* Boot lines */}
      <div style={{width:420,maxWidth:'90vw',marginBottom:30}}>
        {lines.map((l, i) => (
          <div key={i} style={{color: i===lines.length-1 ? '#c0392b' : '#9e8e7e',fontSize:'1.2rem',lineHeight:2,letterSpacing:'0.05em'}}>
            {l}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{width:420,maxWidth:'90vw'}}>
        <div style={{display:'flex',justifyContent:'space-between',color:'#9e8e7e',fontSize:'1rem',marginBottom:8,letterSpacing:'0.1em'}}>
          <span>LOADING</span><span>{progress}%</span>
        </div>
        <div style={{height:2,background:'rgba(192,57,43,0.12)',borderRadius:1}}>
          <div style={{height:'100%',width:`${progress}%`,background:'linear-gradient(90deg,#b8860b,#c0392b)',borderRadius:1,transition:'width 0.1s',boxShadow:'0 0 8px rgba(192,57,43,0.3)'}}/>
        </div>
      </div>

      <style>{`
        @keyframes spin    { to{transform:rotate(360deg)} }
        @keyframes spinRev { to{transform:rotate(-360deg)} }
      `}</style>
    </div>
  );
}
