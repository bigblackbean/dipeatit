import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { authenticate, canOpenSession, resolveViewerLocation } from "../src/lectures/access";
import { courses } from "../src/lectures/registry";
import { courseConfig as course } from "../src/lectures/figma/figma-class-3/course.config";
import { introSlides } from "../src/lectures/figma/figma-class-3/session-01/slides";
import { componentSlides } from "../src/lectures/figma/figma-class-3/session-02/slides";
import { responsiveSlides } from "../src/lectures/figma/figma-class-3/session-03/slides";
import { designSystemMaterials, designSystemSlides } from "../src/lectures/figma/figma-class-3/session-05/slides";

test("session 5 publishes the complete design system PPT with materials and release navigation", () => {
  const session = course.sessions[4];
  assert.equal(session.title, "Figma 디자인 시스템과 AI 활용");
  assert.equal(designSystemSlides.length, 69);
  assert.deepEqual(designSystemSlides.map(slide => slide.sourcePage), Array.from({ length: 69 }, (_, i) => i + 1));
  assert.deepEqual(session.sections, designSystemSlides.map(({ id, title }) => ({ id, title })));
  assert.deepEqual(session.attachments.map(material => material.url), [
    "https://uicolors.app/generate/eda4c4?utm_source=chatgpt.com",
    "https://styles.refero.design/",
    "https://mui.com/material-ui/getting-started/",
  ]);
  assert.deepEqual(session.attachments, designSystemMaterials);
  for (const [index, slide] of designSystemSlides.entries()) {
    assert.equal(slide.id, `section-${String(index + 1).padStart(2, "0")}`);
    assert.ok(slide.body.length);
    if (slide.image) assert.ok(existsSync(join(process.cwd(), "public", slide.image)));
  }
  assert.equal(designSystemSlides[7].formLabels?.length, 8);
  assert.equal(designSystemSlides[14].flow?.length, 12);
  assert.ok(designSystemSlides[46].tree?.includes("FormField / ConfirmPassword"));
  assert.equal(designSystemSlides[47].formLabels?.length, 8);
  assert.ok(designSystemSlides[66].body.some(line => line.includes("Detach 금지")));
  assert.equal(session.accessCode, "FIGMA31210");
  const auth = authenticate("figma3", "figma123")!;
  const params = new URLSearchParams({ course: course.id, session: session.id, section: "69" });
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-09"), null);
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-10")?.index, 68);
});

test("third cohort registers ten evening classes and an isolated login", () => {
  assert.ok(courses.includes(course));
  const auth = authenticate("figma3", "figma123")!;
  assert.deepEqual(auth, { role: "student", courseId: course.id });
  assert.equal(authenticate("figma3", "wrong"), null);
  assert.equal(course.totalHours, 30);
  assert.deepEqual(course.sessions.map(s => s.releaseDate), [1, 3, 4, 8, 10, 15, 17, 18, 22, 24].map(day => `2026-12-${String(day).padStart(2, "0")}`));
  for (const session of course.sessions) {
    assert.equal(session.startTime, "19:00");
    assert.equal(session.endTime, "22:00");
    assert.equal(canOpenSession(auth, course, session, () => false, "2026-11-30"), false);
    assert.equal(canOpenSession(auth, course, session, () => false, session.releaseDate), true);
    assert.equal(canOpenSession(authenticate("figma2", "figma123")!, course, session, () => true, session.releaseDate), false);
  }
});

test("revised lesson retains 28 slides in order with the requested removals", () => {
  assert.equal(introSlides.length, 28);
  const removedPages = new Set([3, 5, 9, 14, 17, 31]);
  assert.deepEqual(introSlides.filter(s => s.sourcePage !== null).map(s => s.sourcePage), Array.from({ length: 32 }, (_, i) => i + 1).filter(page => !removedPages.has(page)));
  assert.deepEqual(introSlides.map(s => s.id), Array.from({ length: 28 }, (_, i) => `section-${String(i + 1).padStart(2, "0")}`));
  assert.equal(introSlides[3].title, "생활 속 UI/UX");
  assert.equal(introSlides[3].images.length, 2);
  assert.equal(introSlides[4].title, "좋은 디자인은 예쁜 디자인?");
  assert.equal(introSlides[5].sourcePage, 6);
  assert.equal(introSlides.find(s => s.sourcePage === 18)?.body.length, 2);
  assert.ok(!introSlides.some(s => s.body.includes("(엣지 케이스)")));
  const menu = introSlides.find(s => s.sourcePage === 21)!;
  assert.equal(menu.id, "section-18");
  for (const name of ["Main Menu", "File", "Agents", "Assets", "Tools", "Variables"]) {
    assert.ok(menu.body.some(line => line.startsWith(`${name}:`) && line.length > name.length + 10));
  }
  for (const slide of introSlides) {
    assert.ok(slide.body.length);
    for (const path of slide.images) assert.ok(existsSync(join(process.cwd(), "public", path)));
  }
  assert.deepEqual(course.sessions[0].attachments, [{
    name: "1회차 수업자료 (Google Drive)",
    url: "https://drive.google.com/drive/folders/1LYKUD9QF3XstvrCiYTRu-MYtmlQKcyxX",
  }]);
  assert.deepEqual(course.sessions[0].sections, introSlides.map(({ id, title }) => ({ id, title })));
  const location = resolveViewerLocation(authenticate("figma3", "figma123")!, new URLSearchParams({ course: course.id, session: "session-01", section: "28" }), () => false, "2026-12-01");
  assert.equal(location?.index, 27);
});

test("session 2 publishes all 40 component slides with its own materials and navigation", () => {
  const session = course.sessions[1];
  assert.equal(session.title, "컴포넌트와 인스턴스");
  assert.equal(componentSlides.length, 40);
  assert.deepEqual(session.sections, componentSlides.map(({ id, title }) => ({ id, title })));
  assert.deepEqual(componentSlides.map(s => s.sourcePage), Array.from({ length: 40 }, (_, i) => i + 1));
  assert.deepEqual(componentSlides.map(s => s.id), Array.from({ length: 40 }, (_, i) => `section-${String(i + 1).padStart(2, "0")}`));
  for (const slide of componentSlides) {
    assert.ok(slide.body.length);
    for (const path of slide.images) assert.ok(existsSync(join(process.cwd(), "public", path)));
  }
  assert.equal(componentSlides[16].title, "컴포넌트 속성 5가지");
  assert.equal(componentSlides[25].title, "Slot Property (심화)");
  assert.equal(componentSlides[38].images.length, 1);
  assert.equal(componentSlides[39].body.length, 5);
  assert.deepEqual(session.attachments, [{ name: "2회차 수업자료 (Google Drive)", url: "https://drive.google.com/drive/folders/1qNoKLWaaQcW2y-XBx3m0UDJlTPuBDxs1" }]);
  const params = new URLSearchParams({ course: course.id, session: session.id, section: "40" });
  const auth = authenticate("figma3", "figma123")!;
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-02"), null);
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-03")?.index, 39);
});

test("session 3 publishes the complete responsive lesson, diagrams, homework, and materials", () => {
  const session = course.sessions[2];
  assert.equal(session.title, "반응형 디자인");
  assert.equal(responsiveSlides.length, 14);
  assert.deepEqual(session.sections, responsiveSlides.map(({ id, title }) => ({ id, title })));
  assert.deepEqual(responsiveSlides.map(s => s.sourcePage), Array.from({ length: 14 }, (_, i) => i + 1));
  assert.deepEqual(responsiveSlides.map(s => s.id), Array.from({ length: 14 }, (_, i) => `section-${String(i + 1).padStart(2, "0")}`));
  assert.deepEqual(responsiveSlides.filter(s => s.constraint).map(s => s.constraint), ["leftTop", "rightTop", "leftBottom", "rightBottom", "leftRight", "topBottom", "center", "scale"]);
  assert.equal(responsiveSlides[10].diagram, "wrap");
  assert.equal(responsiveSlides[11].diagram, "columns");
  assert.ok(existsSync(join(process.cwd(), "public", responsiveSlides[12].image!)));
  assert.equal(responsiveSlides[13].links?.length, 3);
  for (const link of responsiveSlides[13].links!) assert.equal(new URL(link.url).hostname, "help.figma.com");
  assert.deepEqual(session.attachments, [{ name: "3회차 수업자료 (Google Drive)", url: "https://drive.google.com/drive/folders/1CRREciav4yKTtpKlv0iD7eITmbRPUF66" }]);
  const params = new URLSearchParams({ course: course.id, session: session.id, section: "14" });
  const auth = authenticate("figma3", "figma123")!;
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-03"), null);
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-04")?.index, 13);
});
