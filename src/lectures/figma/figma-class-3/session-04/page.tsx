import { sections as prototypeSections } from "../../figma-class-2/session-03/page";
import { PROTOTYPE_MATERIAL_URL } from "../../figma-class-2/session-03/session.config";
import { PrototypeLessonSlideView } from "../../figma-class/session-04/prototype-lesson-slide";
import { prototypeLessonSlides } from "../../figma-class/session-04/slides";

const cover = { ...prototypeLessonSlides[0], eyebrow: "피그마 · 4회차" };

function Cover() {
  return <PrototypeLessonSlideView slide={cover} materialUrl={PROTOTYPE_MATERIAL_URL} />;
}

export const sections = [Cover, ...prototypeSections.slice(1)];
