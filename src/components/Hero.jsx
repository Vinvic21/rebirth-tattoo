import { Phone, MapPin } from "lucide-react";
import { business } from "../data/businessInfo.js";
import { heroPhotos } from "../data/gallery.js";
import storefront from "../assets/storefront.webp";
import StatusChip from "./StatusChip.jsx";

export default function Hero() {
  const { main, tall, side } = heroPhotos;
  return (
    <section className="hero slab slab-photo" style={{ "--bg": `url(${storefront})` }} aria-labelledby="hero-title">
      <div className="hero-copy">
        <StatusChip className="pop" />
        <h1 id="hero-title" className="pop" style={{ "--d": "80ms" }}>{business.name}</h1>
        <p className="lead pop" style={{ "--d": "160ms" }}>
          A tattoo shop in {business.locatedIn} on the Parkway in {business.locality}, Tennessee.
        </p>
        <div className="actions pop" style={{ "--d": "240ms" }}>
          <a className="btn btn-primary" href={business.phoneHref}>
            <Phone size={18} aria-hidden="true" /> Call the shop
          </a>
          <a className="btn btn-secondary" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={18} aria-hidden="true" /> Get directions
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <div className="collage" aria-label="Examples of tattoo work">
        <figure className="frame f-tall pop float" style={{ "--d": "200ms" }}>
          <img src={tall.src} width={tall.width} height={tall.height} alt={tall.alt} fetchpriority="high" decoding="async" />
        </figure>
        <figure className="frame f-main pop float" style={{ "--d": "320ms", animationDelay: "0.6s" }}>
          <img src={main.src} width={main.width} height={main.height} alt={main.alt} decoding="async" />
        </figure>
        <figure className="frame f-side pop float" style={{ "--d": "440ms", animationDelay: "1.2s" }}>
          <img src={side.src} width={side.width} height={side.height} alt={side.alt} decoding="async" />
        </figure>
        <p className="badge pop" style={{ "--d": "560ms" }}>
          {business.locality}, {business.region}
        </p>
      </div>
    </section>
  );
}
