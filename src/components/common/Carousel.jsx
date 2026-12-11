import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { backdropImage } from "../../utils/images";

// Auto-sliding carousel: arrows, dots, pause on hover, swipe on touch screens.
export default function Carousel({ slides }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);
  const n = slides.length;
  const go = (d) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % n), 4500);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div className="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - startX.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
      <div className="carousel-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s) => (
          <div className="slide" key={s.id} style={{ background: backdropImage(s.key) ? `linear-gradient(90deg, rgba(43,26,63,.82) 15%, rgba(43,26,63,.15)), url(${backdropImage(s.key)}) center / cover` : s.bg }}>
            <div className="slide-text">
              <span className="slide-tag">{s.offer}</span>
              <h2>{s.title}</h2>
              <Link to={s.to} className="btn-light" tabIndex={s.id - 1 === i ? 0 : -1}>Shop Now</Link>
            </div>
          </div>
        ))}
      </div>
      <button className="car-arrow left" aria-label="Previous slide" onClick={() => go(-1)}><i className="bi bi-chevron-left" /></button>
      <button className="car-arrow right" aria-label="Next slide" onClick={() => go(1)}><i className="bi bi-chevron-right" /></button>
      <div className="dots">{slides.map((s, k) => <button key={s.id} aria-label={`Slide ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
    </div>
  );
}
