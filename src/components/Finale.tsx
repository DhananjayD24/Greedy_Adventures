import { ChatIcon } from "./icons";
import { Footer } from "./Footer";

export function Finale() {
  return (
    <section className="finale">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt="A tandem skydive pair descending toward a sunny beach landing"
        width={2400}
        height={1600}
        loading="lazy"
        decoding="async"
        className="finale-bg"
        src="/media/finale.jpg"
      />
      <div className="wrap finale-cta">
        <h2>
          Nervous? <br />
          Good. <br />
          Ask away.
        </h2>
        <p>
          The questions first-timers ask most. Anything else, leave <br />
          your number and a real person calls you back.
        </p>
        <button
          type="button"
          className="btn btn-dark btn-wa"
          data-contact="true"
          aria-haspopup="dialog"
        >
          <span className="roll" data-label="Ask us anything">
            <span className="roll-text">Ask us anything</span>
          </span>
          <ChatIcon />
        </button>
      </div>
      <Footer />
    </section>
  );
}
