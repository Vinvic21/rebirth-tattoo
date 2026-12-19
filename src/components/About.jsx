import { Phone } from "lucide-react";
import { business } from "../data/businessInfo.js";
import interior from "../assets/interior.webp";
import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <Reveal className="card about-card">
        <h2 id="about-title">About the shop</h2>
        <p>
          {business.legalName.replace(" LLC", "")} is a tattoo shop at {business.street}, inside {business.locatedIn} in {business.locality}, Tennessee.
        </p>
        <p>
          The work on this page comes from the shop: colour pieces, black and grey, bold traditional designs and fine line work.
        </p>
      </Reveal>
      <Reveal className="card cta-card" delay={120} style={{ "--bg": `url(${interior})` }}>
        <h2>Have an idea?</h2>
        <p>Call the shop and talk it through.</p>
        <a className="btn btn-primary" href={business.phoneHref}>
          <Phone size={18} aria-hidden="true" /> {business.phoneDisplay}
        </a>
      </Reveal>
    </section>
  );
}
