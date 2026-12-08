"use client";
// The proposal video: its own section, shown as a portrait (phone-shaped) film for a YouTube Short.
// The cover is the chosen thumbnail, or the Short's own portrait cover; the YouTube player only loads after a tap.
import { useState } from "react";
import { useWedding } from "./WeddingProvider";
import { useFilmHold } from "./SaveTheDateVideo";
import { proposalVideoId, youtubeEmbed } from "@/lib/youtube";
import { defaultWedding } from "@/lib/wedding";

export default function ProposalVideo() {
  const wedding = useWedding();
  const p = wedding.proposal;
  const [playing, setPlaying] = useState(false);
  const section = useFilmHold(playing, () => setPlaying(false));
  const id = proposalVideoId(p?.url, defaultWedding.proposal.url);
  if (!id) return null;
  const title = p.title || "The Proposal";

  const play = () => setPlaying(true); // the background song steps aside while the film plays (useFilmHold)

  return (
    <section ref={section} id="proposal-video" className="section sec-dark pv">
      <div className="container pv-wrap">
        <header className="sec-head pv-head reveal">
          <p className="eyebrow">{p.eyebrow || "The moment she said yes"}</p>
          <h2 className="title">{title}</h2>
          <div className="rule" />
          {p.note && <p className="pv-note">{p.note}</p>}
        </header>

        <div className="pv-stage reveal d1">
          <span className="pv-heart pv-h1" aria-hidden>♥</span>
          <span className="pv-heart pv-h2" aria-hidden>♥</span>
          <span className="pv-heart pv-h3" aria-hidden>♥</span>
          <div className={`pv-frame ${playing ? "is-playing" : ""}`}>
            {playing ? (
              <iframe
                src={youtubeEmbed(id)}
                title={`${wedding.groom} & ${wedding.bride} — ${title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button type="button" className="vid-poster pv-poster" onClick={play} aria-label={`Play ${title}`}>
                <img src={p.thumbnail || `https://i.ytimg.com/vi/${id}/oar2.jpg`} alt="" loading="lazy" decoding="async"
                  onError={(e) => { const img = e.currentTarget; if (!img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }} />
                <span className="pv-shade" />
                <span className="vid-play" aria-hidden>
                  <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
                </span>
                <span className="pv-cap">Tap to watch</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
