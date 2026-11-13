import type { SessionConfig } from "../../../types";
import { promptServiceSlides } from "./slides";

export const sessionConfig: SessionConfig = {
  id: "session-04",
  session: 4,
  title: "GPT와 프롬프트 · 서비스 기획",
  releaseDate: "2026-11-14",
  accessCode: "FIGMA21114",
  attachments: [],
  sections: promptServiceSlides.map(({ id, title }) => ({ id, title })),
};
