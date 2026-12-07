"use client";

import { useRef, useState } from "react";
import type { Reel } from "@/lib/data";

export function ReelCard({ reel }: { reel: Reel }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      if (!video.src) video.src = reel.video;
      const attempt = video.play();
      if (attempt) {
        attempt.then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else {
        setPlaying(true);
      }
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <figure
      className={`reel-card${playing ? "" : " paused"}`}
      role="button"
      tabIndex={0}
      aria-label={`Play ${reel.title.toLowerCase()} in ${reel.countryName}`}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={reel.poster}
        aria-label={`${reel.title} in ${reel.countryName}: ${reel.caption}`}
      />
      <span className="reel-loc">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={reel.flag} alt="" width={20} height={20} loading="lazy" />
        {reel.countryName}
      </span>
      <figcaption>
        <strong>{reel.title}</strong>
        <span>{reel.caption}</span>
      </figcaption>
    </figure>
  );
}
