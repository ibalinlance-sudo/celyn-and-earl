"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useWedding } from "./WeddingProvider";
import Photo from "./Photo";
import type { DressGroup } from "@/lib/wedding";

// Bold every "Semi formal / Formal" (any case/spacing) so the attire stands out.
function highlightAttire(text: string) {
  return text.split(/(semi[\s-]?formal\s*\/\s*formal)/gi).map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="attire-hl">{part}</strong> : part
  );
}

/** An illustration with its empty transparent margins trimmed off (measured once it loads), so the figures
 *  themselves fill the frame instead of the blank canvas around them. Untrimmed until measured, or if it can't be. */
function TrimImg({ src, alt, className }: { src: string; alt: string; className: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [box, setBox] = useState<{ ar: number; l: number; t: number; w: number; h: number } | null>(null);
  const measure = useCallback(() => {
    const img = ref.current;
    if (!img?.naturalWidth) return;
    try {
      const W = 160, H = Math.max(1, Math.round((W * img.naturalHeight) / img.naturalWidth));
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      const x = c.getContext("2d", { willReadFrequently: true });
      if (!x) return;
      x.drawImage(img, 0, 0, W, H);
      const d = x.getImageData(0, 0, W, H).data;
      let l = W, t = H, r = -1, b = -1;
      for (let y = 0; y < H; y++) for (let k = 0; k < W; k++) {
        if (d[(y * W + k) * 4 + 3] > 16) { if (k < l) l = k; if (k > r) r = k; if (y < t) t = y; if (y > b) b = y; }
      }
      if (r < 0) return;
      const w = (r - l + 1) / W, h = (b - t + 1) / H;
      if (w > 0.96 && h > 0.96) return; // nothing worth trimming (or no transparency)
      setBox({ ar: (w * img.naturalWidth) / (h * img.naturalHeight), l: l / W, t: t / H, w, h });
    } catch { /* a cross-origin picture can't be read: keep it untrimmed */ }
  }, []);
  useEffect(() => { setBox(null); if (ref.current?.complete) measure(); }, [src, measure]);
  return (
    <span className={`trim ${className} ${box ? "is-trimmed" : ""}`} data-wide={box ? (box.ar > 1.15 ? "" : undefined) : undefined}
      style={box ? ({ "--ar": box.ar } as React.CSSProperties) : undefined}>
      <img ref={ref} src={src} alt={alt} loading="lazy" decoding="async" onLoad={measure}
        style={box ? { width: `${100 / box.w}%`, left: `${(-box.l / box.w) * 100}%`, top: `${(-box.t / box.h) * 100}%` } : undefined} />
    </span>
  );
}

export default function DressCode() {
  const wedding = useWedding();
  const dc = wedding.dressCode;
  const groups = dc.showGroups === false ? [] : dc.groups.filter((g) => !g.hidden);
  const showMotif = dc.showMotif !== false && wedding.motif.length > 0;

  return (
    <section id="dress-code" className="sec-cream">
      <div className="dress-hero">
        <div className="bg-photo"><Photo name="dresscode" alt="" /></div>
        <div className="shade" />
        <div className="inner reveal">
          <p className="eyebrow">Dress Code</p>
          <h2 className="title">What to <em>Wear</em></h2>
          <div className="rule" />
          {dc.subtitle && <p className="dress-sub"><span>{dc.subtitle}</span></p>}
        </div>
      </div>
      <div className="section dress-body" style={{ paddingTop: 30 }}>
        {dc.showGuide !== false && dc.guideImage && (
          <figure className="dress-figures reveal d1">
            <span className="at-halo" aria-hidden />
            <TrimImg className="df-img" src={dc.guideImage} alt="Attire guide in the wedding colors" />
            <img className="at-flora at-flora-l" src="/decoration/bottom-left-deco.webp" alt="" aria-hidden />
            <img className="at-flora at-flora-r" src="/decoration/bottom-right.webp" alt="" aria-hidden />
          </figure>
        )}
        <div className="narrow">
          {dc.kind && <p className="dress-kind reveal"><span className="dk-orn" aria-hidden>❦</span>{dc.kind}<span className="dk-orn" aria-hidden>❦</span></p>}
          {showMotif && (
            <div className="motif reveal d1">
              {wedding.motif.map((c) => (
                <div key={c.hex + c.name} className="motif-item">
                  <span className="motif-dot" style={{ background: c.hex }} />
                  <span className="motif-name">{c.name}</span>
                </div>
              ))}
            </div>
          )}
          {dc.intro && <p className="dress-note reveal d1">{highlightAttire(dc.intro)}</p>}
        </div>
        {groups.length > 0 && <AttireTabs groups={groups} />}
      </div>
    </section>
  );
}

/** One tab per attire group; the chosen group's picture stands on a motif-coloured arch (swipe or use the arrows on phones). */
function AttireTabs({ groups }: { groups: DressGroup[] }) {
  const [active, setActive] = useState(0);
  const touch = useRef<number | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const n = groups.length;
  const go = (i: number) => {
    const next = (i + n) % n;
    setActive(next);
    const el = tabs.current?.children[next] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };
  const g = groups[Math.min(active, n - 1)];
  return (
    <div className="at reveal d1">
      <div ref={tabs} className="at-tabs" role="tablist" aria-label="Attire guide">
        {groups.map((x, i) => (
          <button key={x.title + i} role="tab" aria-selected={i === active} className={`at-tab ${i === active ? "on" : ""}`} onClick={() => go(i)}>
            {x.title}
          </button>
        ))}
      </div>
      <div key={active} className="at-card" role="tabpanel">
        {g.image && (
          <div
            className="at-stage"
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touch.current == null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              touch.current = null;
              if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
            }}
          >
            <figure className="at-fig">
              <span className="at-halo" aria-hidden />
              <TrimImg className="at-person" src={g.image} alt={`${g.title} attire`} />
              <span className="at-ground" aria-hidden />
              <img className="at-flora at-flora-l" src="/decoration/bottom-left-deco.webp" alt="" aria-hidden />
              <img className="at-flora at-flora-r" src="/decoration/bottom-right.webp" alt="" aria-hidden />
            </figure>
            {n > 1 && (
              <>
                <button className="at-arrow prev" onClick={() => go(active - 1)} aria-label="Previous attire">‹</button>
                <button className="at-arrow next" onClick={() => go(active + 1)} aria-label="Next attire">›</button>
              </>
            )}
            {n > 1 && (
              <div className="at-dots" aria-hidden>
                {groups.map((_, i) => <span key={i} className={i === active ? "on" : ""} />)}
              </div>
            )}
          </div>
        )}
        <div className="at-info">
          <p className="at-n">{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
          <h3 className="at-title">{g.title}</h3>
          {g.gentlemen && <div className="at-row"><h4>{g.gentlemenLabel || "Gentlemen"}</h4><p>{highlightAttire(g.gentlemen)}</p></div>}
          {g.ladies && <div className="at-row"><h4>{g.ladiesLabel || "Ladies"}</h4><p>{highlightAttire(g.ladies)}</p></div>}
          {g.colors.length > 0 && (
            <div className="at-swatches" aria-label="Palette">
              {g.colors.map((c, k) => <span key={c + k} className="at-swatch" style={{ background: c }} title={c} />)}
            </div>
          )}
          {g.note && <p className="at-note">{g.note}</p>}
        </div>
      </div>
    </div>
  );
}
