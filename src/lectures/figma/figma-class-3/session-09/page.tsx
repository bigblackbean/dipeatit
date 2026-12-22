import { VibeLessonSlide } from "./vibe-lesson-slide";
import { vibeSlides } from "./slides";

export const sections = vibeSlides.map(slide => {
  function Section() {
    return <VibeLessonSlide slide={slide} />;
  }
  Section.displayName = `Figma3VibeSection${slide.sourcePage}`;
  return Section;
});
