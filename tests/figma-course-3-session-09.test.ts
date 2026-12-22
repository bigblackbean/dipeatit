import assert from "node:assert/strict";
import { test } from "node:test";
import { authenticate, resolveViewerLocation } from "../src/lectures/access";
import { courseConfig } from "../src/lectures/figma/figma-class-3/course.config";
import { vibeSlides } from "../src/lectures/figma/figma-class-3/session-09/slides";

test("cohort 3 session 9 publishes all 49 source pages in order", () => {
  const session = courseConfig.sessions[8];
  assert.equal(session.id, "session-09");
  assert.equal(session.title, "AI 툴을 활용한 바이브코딩 · 1회차");
  assert.equal(vibeSlides.length, 49);
  assert.deepEqual(vibeSlides.map(s => s.sourcePage), Array.from({ length: 49 }, (_, i) => i + 1));
  assert.deepEqual(vibeSlides.map(s => s.id), Array.from({ length: 49 }, (_, i) => `section-${String(i + 1).padStart(2, "0")}`));
  assert.deepEqual(session.sections, vibeSlides.map(({ id, title }) => ({ id, title })));
  assert.equal(courseConfig.sessions[7].sections[0].title, "수업자료 준비 중");
  assert.equal(courseConfig.sessions[9].sections[0].title, "수업자료 준비 중");
  assert.equal(vibeSlides[9].panels.length, 15);
  assert.equal(vibeSlides.filter(s => s.kind === "prompt" && s.prompt).length, 6);
  assert.ok(vibeSlides[46].prompt?.includes("OpenAI API는 아직 구현하지 않음"));
  const auth = authenticate("figma3", "figma123")!;
  const params = new URLSearchParams({ course: courseConfig.id, session: session.id, section: "49" });
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-21"), null);
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-22")?.index, 48);
});
