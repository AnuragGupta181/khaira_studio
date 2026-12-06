"use client";
/* eslint-disable @next/next/no-img-element -- plain <img> keeps the kit's frame styles */
// Product screens in a carousel: one screen shown at a time, the others stacked behind it.
// Previous and next buttons, one dot per screen, arrow keys and a swipe all change the screen.
// No autoplay and no sideways scroller, so the page stays calm and the visitor sets the pace.
import { useRef, useState } from "react";

export default function ProductCarousel({ name, screens }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);
  const go = (i) => setIndex((i + screens.length) % screens.length);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
  };
  const onPointerDown = (e) => { startX.current = e.clientX; };
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="pc" role="region" aria-roledescription="carousel" aria-label={`${name} screens`}>
      <div
        className="pc__view"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { startX.current = null; }}
        aria-live="polite"
      >
        {screens.map((s, i) => (
          <div
            className="pc__slide"
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${screens.length}`}
            aria-hidden={i === index ? undefined : "true"}
            data-on={i === index ? "" : undefined}
          >
            <img src={s.src} alt={s.alt} width="1280" height="720" decoding="async" draggable="false" data-source="client" data-subject="product" />
          </div>
        ))}
      </div>
      <div className="pc__bar">
        <button type="button" className="pc__btn" onClick={() => go(index - 1)} aria-label={`Previous ${name} screen`}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <div className="pc__dots">
          {screens.map((s, i) => (
            <button
              type="button"
              key={s.src}
              className="pc__dot"
              aria-label={`Show screen ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="pc__btn" onClick={() => go(index + 1)} aria-label={`Next ${name} screen`}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}
