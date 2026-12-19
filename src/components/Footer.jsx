import { business } from "../data/businessInfo.js";

export default function Footer() {
  return (
    <footer className="slab slab-dark footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">{business.name}</p>
          <address>
            {business.street}, {business.locatedIn}<br />
            {business.locality}, {business.region} {business.postalCode}
          </address>
        </div>
        <nav aria-label="Footer">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
        </nav>
        <div>
          <p><a href={business.phoneHref}>{business.phoneDisplay}</a></p>
          <p>
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
              Get directions<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {business.legalName}</p>
    </footer>
  );
}
