import { DesignSystemLessonSlide } from "./design-system-lesson-slide";
import { designSystemSlides } from "./slides";

export const sections = designSystemSlides.map((slide, index) => {
  function Section() {
    return <DesignSystemLessonSlide slide={slide} number={index + 1} />;
  }
  Section.displayName = `Figma3DesignSystemSection${index + 1}`;
  return Section;
});
