import { IntroLessonSlide } from "./intro-lesson-slide";
import { introSlides } from "./slides";

export const sections = introSlides.map((slide, index) => {
  function Section() {
    return <IntroLessonSlide slide={slide} number={index + 1} />;
  }
  Section.displayName = `Figma3IntroSection${index + 1}`;
  return Section;
});
