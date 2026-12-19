import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "../data/gallery.js";
import Reveal from "./Reveal.jsx";

export default function Gallery() {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const count = gallery.length;

  const openAt = (i) => {
    setIndex(i);
    document.body.classList.add("no-scroll");
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (d) => setIndex((i) => (i + d + count) % count);

  useEffect(() => {
    const dlg = dialogRef.current;
    const onClose = () => document.body.classList.remove("no-scroll");
    dlg?.addEventListener("close", onClose);
    return () => dlg?.removeEventListener("close", onClose);
  }, []);

  const onKey = (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };
  const item = gallery[index];

  return (
    <section id="gallery" className="slab slab-leather" aria-labelledby="gallery-title">
      <Reveal as="h2" id="gallery-title" className="section-title">Recent work</Reveal>
      <div className="masonry">
        {gallery.map((g, i) => (
          <Reveal as="div" key={g.src} className="tile-wrap" delay={(i % 3) * 80}>
            <button type="button" className="tile frame" onClick={() => openAt(i)}>
              <img src={g.src} width={g.width} height={g.height} alt={g.alt} loading="lazy" decoding="async" />
              <span className="sr-only">Open larger view: {g.title}</span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog ref={dialogRef} className="lightbox" onKeyDown={onKey} aria-label="Photo viewer"
        onClick={(e) => e.target === dialogRef.current && close()}>
        <div className="lb-inner">
          <button type="button" className="lb-btn lb-close" onClick={close}>
            <X size={22} aria-hidden="true" /><span className="sr-only">Close</span>
          </button>
          <img src={item.src} width={item.width} height={item.height} alt={item.alt} />
          <div className="lb-bar">
            <button type="button" className="lb-btn" onClick={() => step(-1)}>
              <ChevronLeft size={22} aria-hidden="true" /><span className="sr-only">Previous photo</span>
            </button>
            <p className="lb-cap" aria-live="polite">{item.title}, {index + 1} of {count}</p>
            <button type="button" className="lb-btn" onClick={() => step(1)}>
              <ChevronRight size={22} aria-hidden="true" /><span className="sr-only">Next photo</span>
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
