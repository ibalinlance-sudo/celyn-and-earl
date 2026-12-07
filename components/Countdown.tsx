"use client";
import { useEffect, useState } from "react";
import { useWedding } from "./WeddingProvider";
import { weddingDate, weekdayOf } from "@/lib/date";

function parts(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return { done: ms === 0, units: [["Days", Math.floor(s / 86400)], ["Hours", Math.floor((s % 86400) / 3600)], ["Minutes", Math.floor((s % 3600) / 60)], ["Seconds", s % 60]] as const };
}

/** Countdown to the ceremony, framed like a stationery card. */
export default function Countdown() {
  const w = useWedding();
  const c = w.countdown;
  const [t, setT] = useState<ReturnType<typeof parts> | null>(null);
  useEffect(() => {
    const target = weddingDate(w);
    setT(parts(target));
    const id = setInterval(() => setT(parts(target)), 1000);
    return () => clearInterval(id);
  }, [w]);

  const units = t?.units ?? [["Days", 0], ["Hours", 0], ["Minutes", 0], ["Seconds", 0]];
  return (
    <section id="countdown" className="section cd">
      <div className="cd-bg" aria-hidden style={c?.image ? { "--cd-img": `url("${c.image}")` } as React.CSSProperties : undefined} />
      <div className="container">
        <div className="cd-card reveal">
          <p className="cd-eyebrow">{c?.eyebrow}</p>
          <h2 className="cd-title">{c?.title}</h2>
          <div className="cd-orn" aria-hidden><span />✦<span /></div>
          <p className="cd-date">{weekdayOf(w)} · {w.dateLabel} · {w.ceremony.time}</p>
          {t?.done ? (
            <p className="cd-today">Today, we say &ldquo;I do&rdquo;</p>
          ) : (
            <div className="cd-units" role="timer" aria-label="Countdown to the wedding">
              {units.map(([label, n], i) => (
                <div key={label} className="cd-unit-wrap">
                  {i > 0 && <span className="cd-sep" aria-hidden>:</span>}
                  <div className="cd-unit">
                    <span key={t ? n : "x"} className="cd-num" suppressHydrationWarning>{t ? String(n).padStart(2, "0") : "--"}</span>
                    <span className="cd-lbl">{label}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {c?.note && <p className="cd-note">{c.note}</p>}
        </div>
      </div>
    </section>
  );
}
