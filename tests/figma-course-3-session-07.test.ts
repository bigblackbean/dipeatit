import assert from "node:assert/strict";
import { test } from "node:test";
import { authenticate, resolveViewerLocation } from "../src/lectures/access";
import { courseConfig } from "../src/lectures/figma/figma-class-3/course.config";
import { getGridMetrics, gridPresets, guidelineMaterials, guidelineSlides } from "../src/lectures/figma/figma-class-3/session-07/slides";

test("cohort 3 session 7 publishes all source slides and opens its final reference page on December 17", () => {
  const session = courseConfig.sessions[6];
  assert.equal(session.title, "Figma 가이드라인과 그리드 시스템");
  assert.equal(guidelineSlides.length, 26);
  assert.deepEqual(guidelineSlides.map(slide => slide.sourcePage), Array.from({ length: 26 }, (_, i) => i + 1));
  assert.deepEqual(session.sections, guidelineSlides.map(({ id, title }) => ({ id, title })));
  assert.deepEqual(session.attachments, guidelineMaterials);
  const params = new URLSearchParams({ course: courseConfig.id, session: session.id, section: "26" });
  const auth = authenticate("figma3", "figma123")!;
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-16"), null);
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-17")?.index, 25);
  assert.equal(resolveViewerLocation(authenticate("figma2", "figma123")!, params, () => true, "2026-12-17"), null);
});

test("KRDS grid and four-column cards fill each content area without exceeding the 1200px cap", () => {
  assert.deepEqual(gridPresets.map(preset => getGridMetrics(preset).contentWidth), [328, 720, 976, 1200]);
  assert.deepEqual(gridPresets.map(preset => getGridMetrics(preset).outerMargin), [16, 24, 24, 40]);
  for (const preset of gridPresets) {
    const { contentWidth, outerMargin, columnWidth, cardWidth } = getGridMetrics(preset);
    assert.ok(contentWidth <= 1200);
    assert.ok(outerMargin >= preset.margin);
    assert.ok(columnWidth > 0);
    assert.equal(contentWidth + outerMargin * 2, preset.width);
    const occupied = cardWidth * preset.cards + preset.gutter * (preset.cards - 1);
    assert.ok(Math.abs(occupied - contentWidth) < .0001, `${preset.name} cards must fit the content width`);
  }
});
