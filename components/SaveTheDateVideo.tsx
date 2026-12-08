"use client";
// A film (the prenup teaser, or the proposal video): shows the chosen thumbnail with a play button; the YouTube player is only loaded after a tap.
import { useEffect, useRef, useState } from "react";
import { useWedding } from "./WeddingProvider";
import { youtubeEmbed, youtubeId, youtubeThumb } from "@/lib/youtube";

/** While a film plays the background song is held; scrolling the film's section out of view stops the film
 *  and lets the song fade back in. */
export function useFilmHold(playing: boolean, stop: () => void) {
  const ref = useRef<HTMLElement>(null);
  const stopRef = useRef(stop);
  stopRef.current = stop;
  useEffect(() => {
    if (!playing) return;
    window.dispatchEvent(new Event("wedding:music-hold"));
    const el = ref.current;
    const io = el && new IntersectionObserver(([e]) => { if (!e.isIntersecting) stopRef.current(); });
    if (el && io) io.observe(el);
    return () => { io?.disconnect(); window.dispatchEvent(new Event("wedding:music-release")); };
  }, [playing]);
  return ref;
}

export default function SaveTheDateVideo({ which = "video" }: { which?: "video" | "proposal" }) {
  const wedding = useWedding();
  const [playing, setPlaying] = useState(false);
  const video = wedding[which];
  const section = useFilmHold(playing, () => setPlaying(false));
  const id = youtubeId(video?.url);
  if (!id) return null;

  const play = () => setPlaying(true); // the background song steps aside while the film plays (useFilmHold)

  return (
    <section ref={section} id={which === "video" ? "video" : "proposal-video"} className="section sec-dark std-video">
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow">{video.eyebrow || "A little film for you"}</p>
          <h2 className="title">{video.title || "Our Film"}</h2>
          <div className="rule" />
        </header>

        <div className="vid-frame reveal d1">
          {playing ? (
            <iframe
              src={youtubeEmbed(id)}
              title={`${wedding.groom} & ${wedding.bride} — ${video.title || "Our Film"}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button type="button" className="vid-poster" onClick={play} aria-label={`Play the ${video.title || "video"}`}>
              <img src={video.thumbnail || youtubeThumb(id)} alt="" loading="lazy" decoding="async" />
              <span className="vid-shade" />
              <span className="vid-play" aria-hidden>
                <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
