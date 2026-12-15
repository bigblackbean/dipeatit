import { DevModeLessonSlide } from "./dev-mode-lesson-slide";
import { devModeSlides } from "./slides";

export const sections = devModeSlides.map((slide, index) => {
  function Section() {
    return <DevModeLessonSlide slide={slide} number={index + 1} />;
  }
  Section.displayName = `Figma3DevModeSection${index + 1}`;
  return Section;
});
