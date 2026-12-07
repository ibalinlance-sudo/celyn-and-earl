"use client";
import { useCallback, useEffect, useState } from "react";
import { useWedding } from "./WeddingProvider";
import { IconCopy } from "./Icons";
import { useToast, copyText } from "./useToast";

/** Prenup gallery: part 1 (photos.gallery, with the hashtag) or part 2 (gallery2). */
export default function Gallery({ part = 1 }: { part?: 1 | 2 }) {
  const [idx, setIdx] = useState<number | null>(null);
  const wedding = useWedding();
  const srcs = (part === 1 ? wedding.photos.gallery : wedding.gallery2) ?? [];
  const toast = useToast();
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + srcs.length) % srcs.length)), [srcs.length]);

  useEffect(() => {
    if (idx === null) return;
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.classList.remove("locked"); };
  }, [idx, go]);

  return (
    <section id={part === 1 ? "gallery" : "gallery-2"} className={`section ${part === 1 ? "sec-ivory" : "sec-cream"}`}>
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow">Prenup Photos · Part {part === 1 ? "I" : "II"}</p>
          <h2 className="title">{part === 1 ? <>Our <em>Story</em> in Frames</> : <>More <em>Moments</em> of Us</>}</h2>
          <div className="rule" />
        </header>
        {part === 1 && wedding.hashtag && (
          <div className="gal-tag reveal">
            <p className="gal-tag-hint">Help us capture! Please share your photos and videos with us using our official hashtag</p>
            <p className="gal-tag-name">
              {wedding.hashtag}
              <button type="button" className="gal-tag-copy" aria-label="Copy hashtag" title="Copy hashtag"
                onClick={async () => (await copyText(wedding.hashtag)) && toast.show("Hashtag copied")}>
                <IconCopy />
              </button>
            </p>
          </div>
        )}
        <div className="gallery-grid">
          {srcs.map((src, i) => (
            <button key={src} className="g-item reveal" onClick={() => setIdx(i)} aria-label={`Open photo ${i + 1}`}>
              <img src={src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>

      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <img src={srcs[idx]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIdx(null)}>✕</button>
          <button className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
          <button className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          <div className="lb-count">{idx + 1} / {srcs.length}</div>
        </div>
      )}
      {toast.node}
    </section>
  );
}
