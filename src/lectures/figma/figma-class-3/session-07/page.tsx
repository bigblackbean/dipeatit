import { GuidelineLessonSlide } from "./guideline-lesson-slide";
import { guidelineSlides } from "./slides";

export const sections = guidelineSlides.map((slide, index) => {
  function Section() {
    return <GuidelineLessonSlide slide={slide} number={index + 1} />;
  }
  Section.displayName = `Figma3GuidelineSection${index + 1}`;
  return Section;
});
