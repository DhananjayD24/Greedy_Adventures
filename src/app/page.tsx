import { ContactWidget } from "@/components/ContactWidget";
import { CourseRail } from "@/components/CourseRail";
import { Destinations } from "@/components/Destinations";
import { Faq } from "@/components/Faq";
import { Finale } from "@/components/Finale";
import { Hero } from "@/components/Hero";
import { Reels } from "@/components/Reels";
import { Stories } from "@/components/Stories";
import { Why } from "@/components/Why";
import { courses, experiences } from "@/lib/data";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <Destinations />
        <Why />
        <CourseRail
          id="experiences"
          label="Experiences"
          title="Pick your first jump"
          rowLabel="Skydiving experiences"
          items={experiences}
        />
        <CourseRail
          id="learn"
          label="Learn"
          title="Ready to jump on your own?"
          rowLabel="Skydiving courses"
          items={courses}
        />
        <Reels />
        <Stories />
        <Faq />
        <Finale />
      </main>
      <ContactWidget />
    </>
  );
}
