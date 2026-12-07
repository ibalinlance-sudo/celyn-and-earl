"use client";
import { useWedding } from "./WeddingProvider";
import Monogram from "./Monogram";
import SectionDeco from "./SectionDeco";
import { weekdayOf } from "@/lib/date";

/** Welcome note: an arched photo with a small tilted print over its corner, beside a letter card
 *  (drop cap, signature and monogram seal). */
export default function Welcome() {
  const w = useWedding();
  const { welcome, weddingTheme } = w;
  const lines = (welcome?.lines ?? []).filter(Boolean);
  if (!lines.length) return null;
  const image2 = welcome.image2;
  return (
    <section id="welcome" className="section sec-ivory grain has-deco welcome">
      <SectionDeco spots={["tl", "br"]} />
      <div className="container welcome-grid">
        {welcome.image && (
          <div className="wl-photos reveal">
            <figure className="wl-arch">
              <img src={welcome.image} alt={`${w.groom} and ${w.bride}`} loading="lazy" decoding="async" />
            </figure>
            {image2 && (
              <figure className="wl-print">
                <img src={image2} alt="" loading="lazy" decoding="async" />
              </figure>
            )}
            <span className="wl-stamp" aria-hidden>
              <Monogram />
            </span>
          </div>
        )}
        <article className="wl-card reveal d1">
          <p className="eyebrow">{welcome.eyebrow}</p>
          <h2 className="title welcome-title">{welcome.title}</h2>
          <div className="wl-orn" aria-hidden><span />✦<span /></div>
          {lines.map((l, i) => <p key={i} className={`welcome-line${i === 0 ? " wl-first" : ""}`}>{l}</p>)}
          {welcome.signoff && <p className="welcome-sign">{welcome.signoff}</p>}
          <p className="wl-date">
            {weekdayOf(w)} · {w.dateLabel}
            {weddingTheme && <><br /><span>A {weddingTheme} Wedding</span></>}
          </p>
        </article>
      </div>
    </section>
  );
}
