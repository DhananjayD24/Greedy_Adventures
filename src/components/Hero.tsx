import { Nav } from "./Nav";
import { ChevronDown } from "./icons";

export function Hero() {
  return (
    <section className="hero">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="A camera flyer and a tandem pair in freefall high above the horizon"
        width={2800}
        height={1867}
        decoding="async"
        className="hero-bg"
        src="/media/hero.jpg"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <Nav />
      <div className="hero-content">
        <h1>Find your kind of adventure</h1>
        <p className="hero-sub">Skydive around the world</p>
        <div className="hero-btns">
          <a href="#destinations" className="btn btn-white">
            <span className="roll" data-label="Destinations">
              <span className="roll-text">Destinations</span>
            </span>
          </a>
          <a href="#learn" className="btn btn-dark">
            <span className="roll" data-label="Learn">
              <span className="roll-text">Learn</span>
            </span>
          </a>
        </div>
      </div>
      <a
        className="hero-scroll"
        href="#destinations"
        aria-label="Scroll to destinations"
      >
        <ChevronDown />
      </a>
    </section>
  );
}
