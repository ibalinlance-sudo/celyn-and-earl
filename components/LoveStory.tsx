"use client";
// Love story: a timeline of chapters (when · title · text · photo), edited in the dashboard's Love Story tab.
// Scroll animation: each chapter card swings in from its own side (left, then right…) every time it scrolls
// into view. Only the card moves; its photo and words stay still inside it.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useWedding } from "./WeddingProvider";
import { photoSide } from "@/lib/wedding";
import SectionDeco from "./SectionDeco";

const SWITCH_MS = 3600;

/** A chapter's photos: one photo, or several that crossfade in turn (each chapter starts at its own moment). */
function StoryShot({ srcs, alt, i }: { srcs: string[]; alt: string; i: number }) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (srcs.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval>;
    const t = setTimeout(() => { id = setInterval(() => setK((n) => (n + 1) % srcs.length), SWITCH_MS); }, (i % 4) * 700);
    return () => { clearTimeout(t); clearInterval(id); };
  }, [srcs.length, i]);
  return (
    <span className="story-shot">
      {/* Library photos are large originals but show at ≤340px: serve a resized copy so it downloads and decodes fast.
          Uploaded/remote photos pass through untouched. */}
      {srcs.map((src, n) => (
        <Image key={src + n} src={src} alt={n === 0 ? alt : ""} fill sizes="(max-width: 759px) 46vw, 340px" quality={78}
          loading="eager" fetchPriority="low" unoptimized={!src.startsWith("/")}
          className={srcs.length > 1 ? `story-swap ${n === k ? "on" : ""}` : undefined} />
      ))}
    </span>
  );
}

export default function LoveStory() {
  const { loveStory } = useWedding();
  const chapters = (loveStory?.chapters ?? []).filter((c) => c.title || c.text || c.image);
  const line = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = line.current;
    if (!ol) return;
    const items = Array.from(ol.querySelectorAll<HTMLElement>(".story-item"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("seen"));
      return;
    }
    // reveal when a card comes on screen; reset once it is fully off screen, so it plays again next time
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.intersectionRatio >= 0.08) e.target.classList.add("seen");
      else if (!e.isIntersecting) e.target.classList.remove("seen");
    }), { threshold: [0, 0.08] });

    // wait until the envelope intro is gone, so no card plays its reveal behind it
    let mo: MutationObserver | undefined;
    const start = () => items.forEach((el) => io.observe(el));
    if (document.body.classList.contains("locked")) {
      mo = new MutationObserver(() => {
        if (!document.body.classList.contains("locked")) { mo?.disconnect(); start(); }
      });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    } else start();
    return () => { io.disconnect(); mo?.disconnect(); };
  }, [chapters.length]);

  if (!chapters.length) return null;

  return (
    <section id="love-story" className="section sec-cream grain story has-deco">
      <div className="story-bg" aria-hidden>{loveStory.background && <span className="story-bg-photo" style={{ backgroundImage: `url("${loveStory.background}")` }} />}<span className="story-bg-word">our story</span></div>
      <SectionDeco spots={["tr", "bl", "ml"]} />
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow">{loveStory.eyebrow}</p>
          <h2 className="title">{loveStory.title}</h2>
          <div className="rule" />
          {loveStory.intro && <p className="lead story-intro">{loveStory.intro}</p>}
        </header>

        <ol ref={line} className="story-line">
          {chapters.map((c, i) => (
            <li key={i} className={`story-item ${photoSide(c, i) === "right" ? "flip" : ""} `}>
              {c.image && (
                <figure className="story-photo">
                  <StoryShot srcs={[...new Set([c.image, ...(c.images ?? [])].filter(Boolean))]} alt={c.title} i={i} />
                </figure>
              )}
              <div className="story-text">
                {c.when && <p className="story-when">{c.when}</p>}
                {c.title && <h3 className="story-title">{c.title}</h3>}
                {c.text && <p className="story-body">{c.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
