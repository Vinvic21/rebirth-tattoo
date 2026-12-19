import { gallery } from "../data/gallery.js";

export default function PhotoStrip() {
  const items = [...gallery, ...gallery];
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {items.map((g, i) => (
          <span className="strip-tile" key={i}>
            <img src={g.src} width={g.width} height={g.height} alt="" loading="lazy" decoding="async" />
          </span>
        ))}
      </div>
    </div>
  );
}
