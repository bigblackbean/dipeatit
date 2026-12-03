import type { CourseConfig } from "../../types";
import { introSlides } from "./session-01/slides";
import { componentSlides } from "./session-02/slides";

const days = [1, 3, 4, 8, 10, 15, 17, 18, 22, 24];
const titles = ["UI/UX와 Figma 시작", "컴포넌트와 인스턴스", "Auto Layout 심화·썸네일", "Component 기초", "Variant와 Properties", "Community·Plugin·AI", "Prototype", "Variables", "Design System", "종합 프로젝트·바이브코딩"];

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
    attachments: index === 0 ? [{ name: "1회차 수업자료 (Google Drive)", url: "https://drive.google.com/drive/folders/1LYKUD9QF3XstvrCiYTRu-MYtmlQKcyxX" }] : index === 1 ? [{ name: "2회차 수업자료 (Google Drive)", url: "https://drive.google.com/drive/folders/1qNoKLWaaQcW2y-XBx3m0UDJlTPuBDxs1" }] : [],
    sections: (index === 0 ? introSlides : index === 1 ? componentSlides : [{ id: "section-01", title: "수업자료 준비 중" }]).map(({ id, title }) => ({ id, title })),
  })),
};
