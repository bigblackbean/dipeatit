import { AiDesignLessonSlide } from "./ai-design-lesson-slide";
import { aiDesignSlides } from "./slides";

export const sections = aiDesignSlides.map(slide => {
  function Section() {
    return <AiDesignLessonSlide slide={slide} />;
  }
  Section.displayName = `Figma3AiDesignSection${slide.sourcePage}`;
  return Section;
});
