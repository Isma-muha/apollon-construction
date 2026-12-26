"use client";
import { useState } from "react";

// ratio : format du curseur (ex. "8/7", "4/5") ; sans ratio, celui de la classe .ba (4/3).
// Les photos sont recadrées à ce format à l'avance : elles remplissent le cadre sans rognage.
export default function BeforeAfter({ before, after, labels, view, ratio }) {
  const [pos, setPos] = useState(50);
  return (
    <figure style={{ margin: 0 }}>
      <div className="ba" style={ratio ? { aspectRatio: ratio } : undefined}>
        <img src={after} alt={view ? `${view} — ${labels.after}` : ""} loading="lazy" />
        <img className="ba-before" src={before} alt={view ? `${view} — ${labels.before}` : ""} loading="lazy" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <div className="line" style={{ left: `${pos}%` }} />
        <div className="knob" style={{ left: `${pos}%` }}>↔</div>
        <span className="tag" style={{ left: 16, background: "rgba(14,15,13,.7)", color: "#f3eee4" }}>{labels.before}</span>
        <span className="tag" style={{ right: 16, background: "rgba(17,100,46,.85)", color: "#fff" }}>{labels.after}</span>
        <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={view ? `${view} — ${labels.hint}` : labels.hint} />
      </div>
      {view && <figcaption style={{ marginTop: 12, fontSize: 13, color: "#8f887a" }}>{view}</figcaption>}
    </figure>
  );
}
