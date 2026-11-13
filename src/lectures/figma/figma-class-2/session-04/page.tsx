import { PromptServiceSlide } from "./prompt-service-slide";
import { promptServiceSlides } from "./slides";

export const sections = promptServiceSlides.map((slide, index) => {
  function Section() {
    return <PromptServiceSlide slide={slide} page={index + 1} />;
  }
  Section.displayName = `FigmaPromptServiceSection${index + 1}`;
  return Section;
});
