import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { authenticate, canOpenSession, resolveViewerLocation } from "../src/lectures/access";
import { courses } from "../src/lectures/registry";
import { courseConfig as course } from "../src/lectures/figma/figma-class-3/course.config";
import { introSlides } from "../src/lectures/figma/figma-class-3/session-01/slides";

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
