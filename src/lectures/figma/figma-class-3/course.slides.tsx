import type { SlideComponent } from "../../types";
import { courseConfig } from "./course.config";
import { sections } from "./session-01/page";
import { IntroLessonSlide } from "./session-01/intro-lesson-slide";
import { sections as componentSections } from "./session-02/page";

export const courseSlides: Record<string, SlideComponent[]> = Object.fromEntries(
  courseConfig.sessions.map(session => {
    function PendingLesson() {
      return <IntroLessonSlide number={1} total={1} slide={{
        id: "section-01", sourcePage: null, eyebrow: `FIGMA 3 · SESSION ${session.session}`,
        title: session.title, images: [],
        body: ["수업자료 준비 중", `${session.releaseDate} · ${session.startTime}–${session.endTime}`, "수업자료가 등록되면 이곳에서 확인할 수 있습니다."],
      }} />;
    }
    return [session.id, session.session === 1 ? sections : session.session === 2 ? componentSections : [PendingLesson]];
  }),
);
