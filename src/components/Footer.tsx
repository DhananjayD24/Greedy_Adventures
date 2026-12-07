import { destinations } from "@/lib/data";

export function Footer() {
  return (
    <footer className="wrap footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="brand-dark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Greedy Adventures"
              loading="lazy"
              width={87}
              height={40}
              decoding="async"
              className="logo-invert"
              src="/media/brand-logo.png"
            />
          </p>
        </div>
        <div>
          <h4>Destinations</h4>
          {destinations.map((place) => (
            <a key={place.name} href={place.href}>
              {place.name}
            </a>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          <a href="#memories">Memories</a>
          <a href="#contact" data-contact="true" aria-haspopup="dialog">
            Contact us
          </a>
        </div>
        <div>
          <h4>Help</h4>
          <a href="/cancellations">Cancellations</a>
          <a href="/bookings">My bookings</a>
          <a href="/account">My account</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Greedy Adventures</span>
        <nav aria-label="Legal">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </nav>
        <span>By Greedy Adventures</span>
      </div>
    </footer>
  );
}
