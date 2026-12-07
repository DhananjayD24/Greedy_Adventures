"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "./icons";

type RailProps = {
  head: ReactNode;
  headClassName: string;
  rowClassName: string;
  label: string;
  children: ReactNode;
};

export function Rail({
  head,
  headClassName,
  rowClassName,
  label,
  children,
}: RailProps) {
  const rowRef = useRef<HTMLElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    update();
    const el = rowRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollBy = (direction: number) => {
    const el = rowRef.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.8, 240);
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <>
      <div className={headClassName}>
        {head}
        <div className="reel-nav">
          <button
            type="button"
            className="round-btn"
            aria-label={`Previous: ${label}`}
            disabled={atStart}
            onClick={() => scrollBy(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="round-btn"
            aria-label={`More: ${label}`}
            disabled={atEnd}
            onClick={() => scrollBy(1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <section
        ref={rowRef}
        className={rowClassName}
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </section>
    </>
  );
}
