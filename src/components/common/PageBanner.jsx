import { useEffect, useState } from "react";
import { backdropImage } from "../../utils/images";

// Cinematic page header: cross-fading background photos with a dark gradient for readable text.
export default function PageBanner({ title, subtitle, keys, children }) {
  const imgs = keys.map(backdropImage).filter(Boolean);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = imgs.length;
  const sig = keys.join();

  useEffect(() => { setI(0); }, [sig]);
  useEffect(() => {
    if (paused || n < 2) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section className="pbanner" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {imgs.map((src, k) => <div key={src} className={`pbanner-bg ${k === i ? "on" : ""}`} style={{ backgroundImage: `url(${src})` }} />)}
      <div className="pbanner-shade" />
      <div className="pbanner-text"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}{children}</div>
      {n > 1 && (
        <>
          <button className="car-arrow left" aria-label="Previous background" onClick={() => setI((i - 1 + n) % n)}><i className="bi bi-chevron-left" /></button>
          <button className="car-arrow right" aria-label="Next background" onClick={() => setI((i + 1) % n)}><i className="bi bi-chevron-right" /></button>
          <div className="dots">{imgs.map((s, k) => <button key={s} aria-label={`Background ${k + 1}`} className={k === i ? "on" : ""} onClick={() => setI(k)} />)}</div>
        </>
      )}
    </section>
  );
}
