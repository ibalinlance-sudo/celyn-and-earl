"use client";
// Love story: a timeline of chapters (when · title · text · photo), edited in the dashboard's Love Story tab.
// Scroll animation: each chapter card drifts in from its own side (left, then right…), its photo develops from
// the top and its words rise in turn; a gold thread draws itself down the timeline as the guest scrolls.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

  // Cards are hidden (".anim") before the first paint, only when the script runs, so the story shows without it.
  useLayoutEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) line.current?.classList.add("anim");
  }, [chapters.length]);

  useEffect(() => {
    const ol = line.current;
    if (!ol || !ol.classList.contains("anim")) return;
    const items = Array.from(ol.querySelectorAll<HTMLElement>(".story-item"));
    // reveal when a card comes on screen; reset only once it has gone back below the screen, so it plays again
    // when scrolling down from above, while cards the guest has scrolled past stay put
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("seen");
      else if (e.boundingClientRect.top > 0) e.target.classList.remove("seen");
    }), { rootMargin: "0px 0px -12% 0px" });

    // the gold thread down the middle draws itself as the guest scrolls through the story
    let raf = 0;
    const draw = () => {
      raf = 0;
      const r = ol.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height));
      ol.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => { raf ||= requestAnimationFrame(draw); };

    // wait until the envelope intro is gone, so no card plays its reveal behind it
    let mo: MutationObserver | undefined, started = false;
    const start = () => {
      if (started) return;
      started = true;
      mo?.disconnect();
      items.forEach((el) => io.observe(el));
      draw();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    };
    // safety net: whatever happens with the intro, the story starts within a few seconds of the page opening
    const late = setTimeout(start, 6000);
    if (document.body.classList.contains("locked")) {
      mo = new MutationObserver(() => { if (!document.body.classList.contains("locked")) start(); });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    } else start();
    return () => {
      clearTimeout(late); io.disconnect(); mo?.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll);
    };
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
            <li key={i} className={`story-item ${photoSide(c, i) === "right" ? "flip" : ""}`}>
              {c.image && (
                <figure className="story-photo">
                  <StoryShot srcs={[...new Set([c.image, ...(c.images ?? [])].filter(Boolean))]} alt={c.title} i={i} />
                </figure>
              )}
              <div className="story-text">
                {c.when?.trim() && <p className="story-when">{c.when.trim()}</p>}
                {c.title?.trim() && <h3 className="story-title">{c.title.trim()}</h3>}
                {c.text?.trim() && <p className="story-body">{c.text.trim()}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
