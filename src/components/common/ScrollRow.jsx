import { useRef } from "react";

// Horizontal carousel: scrollbar hidden, arrow buttons on desktop, swipe on touch screens.
export default function ScrollRow({ children }) {
  const ref = useRef(null);
  const by = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: "smooth" });
  return (
    <div className="scrollrow">
      <button className="sr-arrow left" aria-label="Scroll left" onClick={() => by(-1)}><i className="bi bi-chevron-left" /></button>
      <div className="row-scroll" ref={ref}>{children}</div>
      <button className="sr-arrow right" aria-label="Scroll right" onClick={() => by(1)}><i className="bi bi-chevron-right" /></button>
    </div>
  );
}
