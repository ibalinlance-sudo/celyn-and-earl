// Soft background for a light section: watercolour washes, a fine gold frame, and the rose, hydrangea & candle
// florals in some corners. Each corner has its own artwork (public/decoration); the side sprays reuse the top ones.
// Purely decorative: sits behind the content and ignores clicks.
type Spot = "tl" | "tr" | "bl" | "br" | "ml" | "mr";

const SRC: Record<Spot, string> = {
  tl: "/decoration/top-left.webp",
  tr: "/decoration/top-right.webp",
  bl: "/decoration/bottom-left-deco.webp",
  br: "/decoration/bottom-right.webp",
  ml: "/decoration/top-left.webp",
  mr: "/decoration/top-right.webp",
};

export default function SectionDeco({ spots, frame = true }: { spots: Spot[]; frame?: boolean }) {
  return (
    <div className="sdeco" aria-hidden>
      <span className="sdeco-wash" />
      {frame && <span className="sdeco-frame" />}
      {spots.map((s) => <img key={s} className={`sdeco-flower sdeco-${s}`} src={SRC[s]} alt="" loading="lazy" decoding="async" />)}
    </div>
  );
}
