import { ResponsiveLessonSlide } from "./responsive-lesson-slide";
import { responsiveSlides } from "./slides";

export const sections = responsiveSlides.map((slide, index) => {
  function Section() {
    return <ResponsiveLessonSlide slide={slide} number={index + 1} />;
  }
  Section.displayName = `Figma3ResponsiveSection${index + 1}`;
  return Section;
});
