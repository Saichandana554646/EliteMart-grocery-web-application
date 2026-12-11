import { useEffect, useMemo, useState } from "react";
import { ALIAS } from "../../utils/images";

const EXT = ["jpg", "jpeg", "png", "webp", "img", "avif", "gif"];
// Builds the list of files to try: the given photo, then the same name with other extensions, then alias names (e.g. 1.* for bananas).
function candidates(src) {
  if (!src) return [];
  const m = /^(.*\/products\/)(\d+)\.[a-z0-9]+$/i.exec(src);
  if (!m) return [src];
  const [, dir, id] = m; const out = [src];
  [id, ...(ALIAS[id] || [])].forEach((n) => EXT.forEach((e) => { const u = `${dir}${n}.${e}`; if (!out.includes(u)) out.push(u); }));
  return out;
}

// Shows a photo. If every candidate fails it shows a clearly labelled tile, never a broken-image icon.
export default function ProductImage({ src, alt, label, fit = "contain" }) {
  const list = useMemo(() => candidates(src), [src]);
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [src]);
  if (!list.length || i >= list.length) {
    const text = label || alt || "";
    const hue = [...text].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
    return (
      <div className="img-fallback" role="img" aria-label={alt} style={{ background: `linear-gradient(135deg, hsl(${hue} 80% 93%), hsl(${(hue + 40) % 360} 65% 86%))` }}>
        <span>{text}</span>
      </div>
    );
  }
  return <img className={`fit-${fit}`} src={list[i]} alt={alt} loading="lazy" decoding="async" onError={() => setI((n) => n + 1)} />;
}
