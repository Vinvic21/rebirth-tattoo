import { PenTool, Palette, Contrast, Sparkles } from "lucide-react";
import Reveal from "./Reveal.jsx";

const services = [
  { icon: PenTool, title: "Custom tattoos", text: "Bring your idea and the shop works with you on a design made for you." },
  { icon: Palette, title: "Colour tattoos", text: "Bright, full-colour pieces, from landscapes to portraits and florals." },
  { icon: Contrast, title: "Black and grey", text: "Shaded and line-based work in black and grey ink." },
  { icon: Sparkles, title: "Small and matching tattoos", text: "Small designs, and matching pieces for two or more people." },
];

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <Reveal as="h2" id="services-title" className="section-title">What the shop does</Reveal>
      <ul className="cards">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} className="card service" delay={i * 90}>
            <span className="disc" aria-hidden="true"><s.icon size={26} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
