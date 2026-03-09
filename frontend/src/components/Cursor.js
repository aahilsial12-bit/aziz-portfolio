import React, { useEffect, useRef } from 'react';

export default function Cursor() {
  const outer = useRef(null);
  const inner = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const outerPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (inner.current) {
        inner.current.style.left = e.clientX + 'px';
        inner.current.style.top = e.clientY + 'px';
      }
    };
    const hover = (e) => {
      const el = e.target.closest('a,button,[data-hover]');
      if (outer.current) outer.current.classList.toggle('hovered', !!el);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', hover);

    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      outerPos.current.x = lerp(outerPos.current.x, pos.current.x, 0.12);
      outerPos.current.y = lerp(outerPos.current.y, pos.current.y, 0.12);
      if (outer.current) {
        outer.current.style.left = outerPos.current.x + 'px';
        outer.current.style.top = outerPos.current.y + 'px';
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', hover);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={outer} className="cursor-outer" style={{ position:'fixed', transform:'translate(-50%,-50%)', pointerEvents:'none', zIndex:99999 }} />
      <div ref={inner} className="cursor-inner" />
    </>
  );
}
