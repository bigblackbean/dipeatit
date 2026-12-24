import { AiDesignLessonSlide } from "./ai-design-lesson-slide";
import { aiDesignSlides } from "./slides";

export const sections = aiDesignSlides.map((slide, index) => {
  function Section() {
    return <AiDesignLessonSlide slide={slide} number={index + 1} />;
  }
  Section.displayName = `Figma3AiDesignSection${index + 1}`;
  return Section;
});
