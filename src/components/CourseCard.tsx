import type { CSSProperties } from "react";
import type { Course } from "@/lib/data";

function iconStyle(icon: string) {
  return { "--ph": `url(/media/icons/${icon}.svg)` } as CSSProperties;
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <a href={course.href} className="course">
      <div className="course-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={course.alt}
          loading="lazy"
          width={520}
          height={650}
          decoding="async"
          sizes="(max-width: 760px) 62vw, (max-width: 960px) 33vw, 240px"
          src={course.image}
        />
        <span className="course-tag">{course.tag}</span>
      </div>
      <div className="course-body">
        <h3 title={course.title}>{course.title}</h3>
        <div className="course-meta">
          {course.meta.map((item) => (
            <span key={item.label} title={item.label}>
              <i className="ph" style={iconStyle(item.icon)} aria-hidden="true" />
              <span className="fit">{item.label}</span>
            </span>
          ))}
        </div>
        <div className="course-foot">
          <p className="course-price">
            From <strong>{course.price}</strong>
          </p>
          <span className="course-loc" title={course.countryName}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="flag"
              src={course.countryFlag}
              alt=""
              width={18}
              height={13}
              loading="lazy"
            />
            <span className="fit">{course.countryName}</span>
          </span>
        </div>
      </div>
    </a>
  );
}
