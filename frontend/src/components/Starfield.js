import React, { useMemo } from 'react';

export default function Starfield({ count = 180 }) {
  const stars = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    op: Math.random() * 0.7 + 0.1,
    dur: (Math.random() * 4 + 2) + 's',
    delay: (Math.random() * 6) + 's',
  })), [count]);

  return (
    <div className="starfield">
      {stars.map(s => (
        <div key={s.id} className="star" style={{
          left: s.x + '%', top: s.y + '%',
          width: s.size + 'px', height: s.size + 'px',
          '--op': s.op, '--dur': s.dur, '--delay': s.delay,
        }} />
      ))}
    </div>
  );
}
