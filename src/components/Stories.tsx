import { stories } from "@/lib/data";

export function Stories() {
  return (
    <section
      className="wrap block stories-block"
      aria-labelledby="blogTitle"
    >
      <div className="block-head">
        <div>
          <p className="label">From the blog</p>
          <h2 className="h2" id="blogTitle">
            Read before you jump
          </h2>
        </div>
      </div>
      <ul className="stories">
        {stories.map((story) => (
          <li key={story.href} className="story">
            <a className="story-link" href={story.href}>
              <div className="story-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={story.alt}
                  loading="lazy"
                  width={2400}
                  height={1350}
                  decoding="async"
                  sizes="(max-width: 600px) 72vw, (max-width: 960px) 40vw, 400px"
                  src={story.image}
                />
              </div>
              <h3>{story.title}</h3>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
