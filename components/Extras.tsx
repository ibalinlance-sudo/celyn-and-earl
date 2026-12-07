"use client";
// Smaller content sections: Special Notes & Restrictions, FAQ, Our Favourite Moments and Fun Facts.
// Each hides itself while it has nothing to show.
import { useEffect, useRef, useState } from "react";
import { useWedding } from "./WeddingProvider";
import SectionDeco from "./SectionDeco";

function Head({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <header className="sec-head reveal">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="title">{title}</h2>
      <div className="rule" />
    </header>
  );
}

// Small line icons for the notes, picked from the note's title/text (fallback: a sparkle).
const NOTE_ICONS: [RegExp, React.ReactNode][] = [
  [/black|white|colou?r/i, <><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5v17" /><path d="M12 3.5a8.5 8.5 0 0 0 0 17Z" fill="currentColor" stroke="none" /></>],
  [/not allowed|no shorts|slipper|prohibit|bawal/i, <><circle cx="12" cy="12" r="8.5" /><path d="m6 6 12 12" /></>],
  [/seat|reserved|plus one|guest/i, <><path d="M7 11V5.5A1.5 1.5 0 0 1 8.5 4h7A1.5 1.5 0 0 1 17 5.5V11" /><path d="M5 11h14v3H5zM7 14v6M17 14v6" /></>],
  [/filipiniana|dress|attire|wear/i, <><path d="M9 3h6l-1 4 4 14H6l4-14-1-4Z" /><path d="M8.5 7.5c1 .8 2.2 1.2 3.5 1.2s2.5-.4 3.5-1.2" /></>],
  [/time|late|arriv|prompt/i, <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>],
  [/photo|camera|picture/i, <><path d="M4 8h3l2-3h6l2 3h3v11H4Z" /><circle cx="12" cy="13" r="3.5" /></>],
];
function NoteIcon({ text }: { text: string }) {
  const hit = NOTE_ICONS.find(([re]) => re.test(text));
  if (!hit) return <span className="xn-spark">✦</span>;
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">{hit[1]}</svg>;
}

/** A section opening with a photo that fades into the page and the heading over it (as in What to Wear). */
function Banner({ banner, mobile, children }: { banner?: string; mobile?: string; children: React.ReactNode }) {
  const src = banner || mobile;
  if (!src) return null;
  return (
    <div className="dress-hero ff-hero">
      <div className="bg-photo">
        <picture>
          {banner && mobile && <source media="(max-width: 759px)" srcSet={mobile} />}
          <img src={src} alt="" loading="lazy" decoding="async" />
        </picture>
      </div>
      <div className="shade" />
      <div className="inner reveal">{children}</div>
    </div>
  );
}

export function SpecialNotes() {
  const n = useWedding().notes;
  const items = (n?.items ?? []).filter((i) => i.title || i.text);
  if (!items.length) return null;
  const head = <Head eyebrow={n.eyebrow} title={n.title} />;
  const hasBanner = !!(n.banner || n.bannerMobile);
  return (
    <section id="special-notes" className="grain xn">
      <Banner banner={n.banner} mobile={n.bannerMobile}>{head}</Banner>
      <div className={`section xn-body ${hasBanner ? "has-banner" : ""}`}>
        <div className="container">
          {!hasBanner && head}
          <ul className="xn-list">
            {items.map((it, i) => {
              const warn = /not allowed|no |bawal|avoid/i.test(`${it.title} ${it.text}`);
              return (
                <li key={i} className={`xn-item reveal d${(i % 2) + 1} ${warn ? "warn" : ""}`}>
                  <span className="xn-icon" aria-hidden><NoteIcon text={`${it.title} ${it.text}`} /></span>
                  <span className="xn-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  {it.title && <h3 className="xn-title">{it.title}</h3>}
                  <span className="xn-line" aria-hidden />
                  {it.text && <p className="xn-text">{it.text}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const w = useWedding();
  const f = w.faq;
  const items = (f?.items ?? []).filter((i) => i.q && i.a);
  const [open, setOpen] = useState<number | null>(0);
  if (!items.length) return null;
  return (
    <section id="faq" className="section grain has-deco">
      <span className="faq-word" aria-hidden>questions</span>
      <SectionDeco spots={["tl", "br"]} />
      <div className="container narrow">
        <Head eyebrow={f.eyebrow} title={f.title} />
        <ol className="faq-list reveal d1">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className={`faq-item ${isOpen ? "open" : ""}`}>
                <button className="faq-q" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                  <span className="faq-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq-qt">{it.q}</span>
                  <span className="faq-plus" aria-hidden />
                </button>
                <div className="acc-panel" role="region" aria-hidden={!isOpen}>
                  <div><p className="faq-a">{it.a}</p></div>
                </div>
              </li>
            );
          })}
        </ol>
        {w.coordinator && (
          <p className="faq-more reveal">Still have a question? Message <strong>{w.coordinator}</strong> — we&rsquo;re happy to help.</p>
        )}
      </div>
    </section>
  );
}

/** A row of photos that drifts sideways forever; scrolling the page nudges it a little further (parallax). */
function Marquee({ images, dir }: { images: string[]; dir: "left" | "right" }) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = row.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1 … 1 around the screen centre
      el.style.setProperty("--px", `${(dir === "left" ? 1 : -1) * p * 80}px`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [dir]);
  if (!images.length) return null;
  const loop = [...images, ...images];
  return (
    <div ref={row} className={`fm-row fm-${dir}`} aria-hidden>
      <div className="fm-track" style={{ "--n": images.length } as React.CSSProperties}>
        {loop.map((src, i) => (
          <span key={i} className={`fm-shot ${i % 2 ? "alt" : ""}`}><img src={src} alt="" loading="lazy" decoding="async" {...(/portrait/.test(src) ? { width: 2, height: 3 } : /landscape/.test(src) ? { width: 3, height: 2 } : {})} /></span>
        ))}
      </div>
    </div>
  );
}

export function Favorites() {
  const f = useWedding().favorites;
  const items = (f?.items ?? []).filter((i) => i.title);
  const rows = (f.marquee ?? []).map((r) => r.filter(Boolean));
  const grid = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  // phones: the cards become a swipe carousel; track which one is centred for the dots
  const onScroll = () => {
    const el = grid.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    kids.forEach((k, i) => { if (Math.abs(k.offsetLeft + k.offsetWidth / 2 - mid) < Math.abs(kids[best].offsetLeft + kids[best].offsetWidth / 2 - mid)) best = i; });
    setCur(best);
  };
  const goTo = (i: number) => {
    const el = grid.current, k = el?.children[i] as HTMLElement | undefined;
    if (el && k) el.scrollTo({ left: k.offsetLeft - (el.clientWidth - k.offsetWidth) / 2, behavior: "smooth" });
  };
  if (!items.length) return null;
  return (
    <section id="favorite-moments" className="section grain fav">
      <div className="container">
        <Head eyebrow={f.eyebrow} title={f.title} />
      </div>
      {rows[0]?.length > 0 && <Marquee images={rows[0]} dir="left" />}
      <div className="container">
        <div ref={grid} className="fav-grid" onScroll={onScroll}>
          {items.map((it, i) => (
            <figure key={i} className={`fav-card reveal d${(i % 3) + 1}`} style={{ "--tilt": `${[-3, 2, -1.5][i % 3]}deg` } as React.CSSProperties}>
              <span className="fav-tape" aria-hidden />
              {it.image && (
                <span className="fav-photo">
                  <img src={it.image} alt={it.title} loading="lazy" decoding="async" />
                  <span className="fav-n">0{i + 1}</span>
                </span>
              )}
              <figcaption>
                <h3 className="fav-title">{it.title}</h3>
                <span className="fav-orn" aria-hidden>♡</span>
                {it.text && <p className="fav-text">{it.text}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
        {items.length > 1 && (
          <div className="fav-dots" aria-hidden>
            {items.map((_, i) => <button key={i} tabIndex={-1} className={i === cur ? "on" : ""} onClick={() => goTo(i)} />)}
          </div>
        )}
      </div>
      {rows[1]?.length > 0 && <Marquee images={rows[1]} dir="right" />}
    </section>
  );
}

export function FunFacts() {
  const f = useWedding().funFacts;
  const items = (f?.items ?? []).filter((i) => i.title || i.text);
  if (!items.length) return null;
  const banner = f.banner || f.bannerMobile;
  const head = <Head eyebrow={f.eyebrow} title={f.title} />;
  return (
    <section id="fun-facts" className="grain ff">
      {f.image && <div className="ff-bg" aria-hidden style={{ backgroundImage: `url("${f.image}")` }} />}
      <Banner banner={f.banner} mobile={f.bannerMobile}>{head}</Banner>
      <div className={`section ff-body ${banner ? "has-banner" : ""}`}>
        <div className="container">
          {!banner && head}
          <p className="ff-lead reveal">{items.length} little things you might not know about us</p>
          <ol className="ff-grid">
            {items.map((it, i) => (
              <li key={i} className={`ff-card reveal d${(i % 3) + 1}`} style={{ "--acc": ["#7C9A6B", "#D98A8A", "#C2914D", "#A78BC7", "#F6B48E"][i % 5] } as React.CSSProperties}>
                <span className="ff-big" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <span className="ff-n">{i + 1}</span>
                {it.title && <h3 className="ff-title">{it.title}</h3>}
                {it.text && <p className="ff-text">{it.text}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
