import { Phone, MapPin } from "lucide-react";
import { business, hours } from "../data/businessInfo.js";
import { formatRange } from "../utils/hours.js";
import { useOpenStatus } from "../hooks/useOpenStatus.js";
import storefront from "../assets/storefront.webp";
import StatusChip from "./StatusChip.jsx";
import Reveal from "./Reveal.jsx";

const order = [1, 2, 3, 4, 5, 6, 0];

export default function Visit() {
  const status = useOpenStatus();
  return (
    <section id="visit" className="slab slab-photo visit" style={{ "--bg": `url(${storefront})` }} aria-labelledby="visit-title">
      <Reveal as="h2" id="visit-title" className="section-title">Visit the shop</Reveal>
      <div className="visit-grid">
        <Reveal className="card hours-card">
          <h3>Opening hours</h3>
          <StatusChip />
          <table>
            <caption className="sr-only">Opening hours, Eastern Time</caption>
            <tbody>
              {order.map((d) => {
                const h = hours.find((x) => x.day === d);
                return (
                  <tr key={d} className={status.today === d ? "today" : ""} aria-current={status.today === d ? "date" : undefined}>
                    <th scope="row">{h.label}</th>
                    <td>{formatRange(h)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Reveal>
        <Reveal className="card address-card" delay={120}>
          <h3>Find us</h3>
          <address>
            {business.name}<br />
            {business.street}<br />
            {business.locatedIn}<br />
            {business.locality}, {business.region} {business.postalCode}
          </address>
          <div className="actions">
            <a className="btn btn-primary" href={business.phoneHref}>
              <Phone size={18} aria-hidden="true" /> {business.phoneDisplay}
            </a>
            <a className="btn btn-secondary" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} aria-hidden="true" /> Get directions
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
