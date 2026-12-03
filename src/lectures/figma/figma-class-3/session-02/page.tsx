import { ComponentLessonSlide } from "./component-lesson-slide";
import { componentSlides } from "./slides";

export const sections = componentSlides.map((slide, index) => {
  function Section() {
    return <ComponentLessonSlide slide={slide} number={index + 1} />;
  }
  Section.displayName = `Figma3ComponentSection${index + 1}`;
  return Section;
});
