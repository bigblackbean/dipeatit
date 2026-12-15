import assert from "node:assert/strict";
import { test } from "node:test";
import { authenticate, resolveViewerLocation } from "../src/lectures/access";
import { courseConfig } from "../src/lectures/figma/figma-class-3/course.config";
import { devModeSlides } from "../src/lectures/figma/figma-class-3/session-06/slides";
import { thumbnailHtml } from "../src/lectures/figma/figma-class-3/session-06/thumbnail-example";

test("cohort 3 session 6 opens all 26 PPT pages and the full code example on its release date", () => {
  const session = courseConfig.sessions[5];
  assert.equal(session.title, "Figma Dev Mode와 HTML/CSS");
  assert.equal(session.releaseDate, "2026-12-15");
  assert.equal(session.accessCode, "FIGMA31215");
  assert.equal(devModeSlides.length, 27);
  assert.deepEqual(devModeSlides.slice(0, -1).map(slide => slide.sourcePage), Array.from({ length: 26 }, (_, index) => index + 1));
  assert.deepEqual(session.sections, devModeSlides.map(({ id, title }) => ({ id, title })));
  assert.equal(devModeSlides.at(-1)?.fullCode, thumbnailHtml);
  assert.equal(devModeSlides.at(-1)?.sourcePage, null);
  const auth = authenticate("figma3", "figma123")!;
  const params = new URLSearchParams({ course: courseConfig.id, session: session.id, section: "27" });
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-14"), null);
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-15")?.index, 26);
  const otherCohort = authenticate("figma2", "figma123")!;
  assert.equal(resolveViewerLocation(otherCohort, params, () => true, "2026-12-15"), null);
});

test("the final thumbnail document is complete, self contained, and has valid token and navigation references", () => {
  assert.ok(thumbnailHtml.startsWith("<!DOCTYPE html>\n<html lang=\"ko\">"));
  assert.ok(thumbnailHtml.endsWith("</body>\n</html>"));
  assert.match(thumbnailHtml, /<head>[\s\S]*<meta charset="UTF-8">[\s\S]*<meta name="viewport"[\s\S]*<title>[^<]+<\/title>[\s\S]*<style>[\s\S]*<\/style>[\s\S]*<\/head>\s*<body>/);
  assert.match(thumbnailHtml, /<article class="card"/);
  assert.match(thumbnailHtml, /Figma 디자인 시스템 완전 정복/);
  assert.match(thumbnailHtml, /3시간 · 초급/);
  assert.match(thumbnailHtml, /@media \(min-width: 768px\)/);
  assert.match(thumbnailHtml, /@media \(min-width: 1200px\)/);
  const ids = [...thumbnailHtml.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const match of thumbnailHtml.matchAll(/\bhref="#([^"]+)"/g)) assert.ok(ids.includes(match[1]));
  for (const match of thumbnailHtml.matchAll(/\baria-labelledby="([^"]+)"/g)) assert.ok(ids.includes(match[1]));
  const declaredVariables = new Set([...thumbnailHtml.matchAll(/(--[\w-]+)\s*:/g)].map(match => match[1]));
  for (const match of thumbnailHtml.matchAll(/var\((--[\w-]+)\)/g)) assert.ok(declaredVariables.has(match[1]), `Undefined token ${match[1]}`);
  const images = [...thumbnailHtml.matchAll(/<img\b[^>]+>/g)];
  assert.equal(images.length, 1);
  assert.match(images[0][0], /alt="[^"]+"/);
  const src = images[0][0].match(/src="([^"]+)"/)![1];
  assert.ok(src.startsWith("data:image/svg+xml,"));
  assert.match(decodeURIComponent(src.split(",")[1]), /<svg[\s\S]*강의 이미지[\s\S]*<\/svg>/);
  assert.doesNotMatch(thumbnailHtml, /<script\b|<link\b|src="https?:|\.\.\./);
});
