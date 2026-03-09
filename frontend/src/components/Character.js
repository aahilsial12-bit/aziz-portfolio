import React, { useEffect, useRef, useState } from 'react';
import './Character.css';

const ZONE_COLORS = {
  home:       '#c0392b',
  about:      '#b8860b',
  skills:     '#c0392b',
  projects:   '#1a1a1a',
  experience: '#b8860b',
  services:   '#c0392b',
  contact:    '#1a1a1a',
};

const ZONE_LABELS = {
  home:       'ZONE: HOME BASE',
  about:      'ZONE: DATA VAULT',
  skills:     'ZONE: TECH CORE',
  projects:   'ZONE: PROJECT HUB',
  experience: 'ZONE: TIMELINE',
  services:   'ZONE: SERVICE BAY',
  contact:    'ZONE: COMMS LINK',
};

export default function Character({ x, y, direction, section }) {
  const [currentX, setCurrentX] = useState(x);
  const [currentY, setCurrentY] = useState(y);
  const [trail, setTrail] = useState([]);
  const color = ZONE_COLORS[section] || '#c0392b';
  const label = ZONE_LABELS[section] || '';

  useEffect(() => {
    setTrail(t => [...t.slice(-8), { x: currentX, y: currentY, id: Date.now() }]);
    setCurrentX(x);
    setCurrentY(y);
  }, [x, y]);

  const flip = direction < 0;

  return (
    <div className="char-wrapper" style={{ '--char-x': currentX + '%', '--char-y': currentY + '%', '--char-color': color }}>
      {trail.map((t, i) => (
        <div key={t.id} className="trail-dot" style={{
          left: t.x + '%', top: t.y + '%',
          opacity: (i + 1) / trail.length * 0.25,
          width: (i + 1) * 3 + 'px', height: (i + 1) * 3 + 'px',
          background: color,
        }} />
      ))}

      <div className={`char-body ${flip ? 'flipped' : ''}`}>
        <div className="char-hud-label">{label}</div>

        <svg width="70" height="90" viewBox="0 0 70 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Jetpack flame */}
          <ellipse cx="35" cy="84" rx="5" ry="8" fill={color} opacity="0.5" style={{animation:'glowPulse 0.4s ease-in-out infinite alternate'}}/>
          <ellipse cx="35" cy="82" rx="3" ry="5" fill="white" opacity="0.6" style={{animation:'glowPulse 0.3s ease-in-out infinite alternate'}}/>

          {/* Body suit */}
          <rect x="18" y="38" width="34" height="30" rx="12" fill={`${color}18`} stroke={color} strokeWidth="1.5"/>

          {/* Chest panel */}
          <rect x="26" y="46" width="18" height="10" rx="3" fill={`${color}22`} stroke={color} strokeWidth="1" opacity="0.9"/>
          <circle cx="35" cy="51" r="2" fill={color} style={{animation:'glowPulse 2s ease-in-out infinite'}}/>

          {/* Arms */}
          <rect x="8"  y="42" width="12" height="8" rx="4" fill={`${color}18`} stroke={color} strokeWidth="1.5" transform="rotate(-15 8 42)"/>
          <rect x="50" y="42" width="12" height="8" rx="4" fill={`${color}18`} stroke={color} strokeWidth="1.5" transform="rotate(15 50 42)"/>

          {/* Helmet */}
          <circle cx="35" cy="26" r="18" fill={`${color}0e`} stroke={color} strokeWidth="2"/>
          <ellipse cx="35" cy="27" rx="11" ry="9" fill={`${color}22`} stroke={color} strokeWidth="1"/>
          <ellipse cx="30" cy="24" rx="4" ry="3" fill="white" opacity="0.12" transform="rotate(-15 30 24)"/>
          <circle cx="30" cy="27" r="2" fill={color} opacity="0.9"/>
          <circle cx="40" cy="27" r="2" fill={color} opacity="0.9"/>
          <path d="M30 33 Q35 36 40 33" stroke={color} strokeWidth="1" fill="none" opacity="0.7"/>

          {/* Antenna */}
          <line x1="35" y1="8" x2="35" y2="2" stroke={color} strokeWidth="1.5"/>
          <circle cx="35" cy="2" r="2" fill={color} style={{animation:'glowPulse 1.5s ease-in-out infinite'}}/>

          {/* Jetpack */}
          <rect x="22" y="55" width="26" height="16" rx="4" fill={`${color}18`} stroke={color} strokeWidth="1"/>
          <rect x="26" y="58" width="8" height="4" rx="2" fill={`${color}33`}/>
          <rect x="36" y="58" width="8" height="4" rx="2" fill={`${color}33`}/>

          {/* Legs */}
          <rect x="23" y="66" width="10" height="14" rx="5" fill={`${color}18`} stroke={color} strokeWidth="1.5"/>
          <rect x="37" y="66" width="10" height="14" rx="5" fill={`${color}18`} stroke={color} strokeWidth="1.5"/>

          {/* Boots */}
          <rect x="21" y="77" width="14" height="7" rx="3" fill={`${color}28`} stroke={color} strokeWidth="1.5"/>
          <rect x="35" y="77" width="14" height="7" rx="3" fill={`${color}28`} stroke={color} strokeWidth="1.5"/>
        </svg>

        <div className="char-orbit"><div className="orbit-dot"/></div>
      </div>
    </div>
  );
}
