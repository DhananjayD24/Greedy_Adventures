import type { Course } from "@/lib/data";
import { CourseCard } from "./CourseCard";
import { Rail } from "./Rail";

type CourseRailProps = {
  id: string;
  label: string;
  title: string;
  rowLabel: string;
  items: Course[];
};

export function CourseRail({
  id,
  label,
  title,
  rowLabel,
  items,
}: CourseRailProps) {
  return (
    <section className="wrap block" id={id}>
      <Rail
        head={
          <div>
            <p className="label">{label}</p>
            <h2 className="h2">{title}</h2>
          </div>
        }
        headClassName="block-head"
        rowClassName="courses"
        label={rowLabel}
      >
        {items.map((course) => (
          <CourseCard key={course.title} course={course} />
        ))}
      </Rail>
    </section>
  );
}
