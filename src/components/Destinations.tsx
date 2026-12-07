import { destinations } from "@/lib/data";
import { Rail } from "./Rail";

export function Destinations() {
  return (
    <section className="wrap places-block" id="destinations">
      <Rail
        head={<h2>Where to next?</h2>}
        headClassName="places-head"
        rowClassName="places"
        label="Destinations"
      >
        {destinations.map((place) => (
          <a key={place.name} href={place.href} className="place">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={place.alt}
              loading="lazy"
              width={400}
              height={640}
              decoding="async"
              className="place-img"
              sizes="(max-width: 600px) 44vw, (max-width: 960px) 25vw, 200px"
              src={place.image}
            />
            <div className="place-body">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="place-flag"
                src={place.flag}
                alt=""
                width={20}
                height={20}
                loading="lazy"
              />
              <h3 className="place-name">{place.name}</h3>
              <dl className="place-spec">
                {place.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </a>
        ))}
      </Rail>
    </section>
  );
}
