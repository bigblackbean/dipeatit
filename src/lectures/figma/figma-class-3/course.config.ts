import type { CourseConfig } from "../../types";
import { introSlides } from "./session-01/slides";
import { componentSlides } from "./session-02/slides";
import { responsiveMaterialsUrl, responsiveSlides } from "./session-03/slides";
import { sessionConfig as prototypeSession } from "../figma-class-2/session-03/session.config";
import { designSystemMaterials, designSystemSlides } from "./session-05/slides";
import { devModeSlides } from "./session-06/slides";
import { guidelineMaterials, guidelineSlides } from "./session-07/slides";
import { vibeSlides } from "./session-09/slides";
import { aiDesignMaterialsUrl, aiDesignSlides } from "./session-10/slides";

const days = [1, 3, 4, 8, 10, 15, 17, 18, 22, 24];
const titles = ["UI/UX와 Figma 시작", "컴포넌트와 인스턴스", "반응형 디자인", prototypeSession.title, "Figma 디자인 시스템과 AI 활용", "Figma Dev Mode와 HTML/CSS", "Figma 가이드라인과 그리드 시스템", "Variables", "AI 툴을 활용한 바이브코딩 · 1회차", "Figma 디자인 시스템과 AI 기반 서비스 개발·운영"];
const lessonSlides = [introSlides, componentSlides, responsiveSlides, prototypeSession.sections, designSystemSlides, devModeSlides, guidelineSlides, undefined, vibeSlides, aiDesignSlides];
const materialsUrls = [
  "https://drive.google.com/drive/folders/1LYKUD9QF3XstvrCiYTRu-MYtmlQKcyxX",
  "https://drive.google.com/drive/folders/1qNoKLWaaQcW2y-XBx3m0UDJlTPuBDxs1",
  responsiveMaterialsUrl,
];

export const courseConfig: CourseConfig = {
  id: "261201261224_figma",
  categoryId: "figma",
  categoryName: "피그마",
  title: "피그마 강의 3기",
  startDate: "2026-12-01",
  endDate: "2026-12-24",
  totalHours: 30,
  studentAccount: { id: "figma3", password: "figma123" },
  sessions: days.map((day, index) => ({
    id: `session-${String(index + 1).padStart(2, "0")}`,
    session: index + 1,
    title: titles[index],
    releaseDate: `2026-12-${String(day).padStart(2, "0")}`,
    startTime: "19:00",
    endTime: "22:00",
    accessCode: `FIGMA312${String(day).padStart(2, "0")}`,
    attachments: index === 3
      ? prototypeSession.attachments.map(attachment => ({ ...attachment, name: "4회차 프로토타입 실습 파일 (Figma)" }))
      : index === 4 ? designSystemMaterials
      : index === 6 ? guidelineMaterials
      : index === 9 ? [{ name: "10회차 수업자료 (Google Drive)", url: aiDesignMaterialsUrl }]
      : materialsUrls[index] ? [{ name: `${index + 1}회차 수업자료 (Google Drive)`, url: materialsUrls[index] }] : [],
    sections: (lessonSlides[index] ?? [{ id: "section-01", title: "수업자료 준비 중" }]).map(({ id, title }) => ({ id, title })),
  })),
};
