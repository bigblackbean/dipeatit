import assert from "node:assert/strict";
import { test } from "node:test";
import { authenticate, resolveViewerLocation } from "../src/lectures/access";
import { courseConfig } from "../src/lectures/figma/figma-class-3/course.config";
import { aiDesignSlides } from "../src/lectures/figma/figma-class-3/session-10/slides";

test("cohort 3 session 10 publishes all 33 source slides and the requested Drive materials", () => {
  const session = courseConfig.sessions[9];
  assert.equal(session.id, "session-10");
  assert.equal(session.title, "Figma 디자인 시스템과 AI 기반 서비스 개발·운영");
  assert.equal(aiDesignSlides.length, 33);
  assert.deepEqual(aiDesignSlides.map(s => s.sourcePage), Array.from({ length: 33 }, (_, i) => i + 1));
  assert.deepEqual(aiDesignSlides.map(s => s.id), Array.from({ length: 33 }, (_, i) => `section-${String(i + 1).padStart(2, "0")}`));
  assert.deepEqual(session.sections, aiDesignSlides.map(({ id, title }) => ({ id, title })));
  assert.deepEqual(session.attachments, [{ name: "10회차 수업자료 (Google Drive)", url: "https://drive.google.com/drive/folders/14yjTSstkidXI0unknp1amzvMn8W4Hs_O" }]);
  assert.ok(aiDesignSlides[8].code?.includes("{primitive.blue-600}"));
  assert.ok(aiDesignSlides[16].code?.includes("codex mcp add figma"));
  assert.equal(aiDesignSlides[30].kind, "signup");
  assert.ok(aiDesignSlides[31].code?.includes("독립 검사 도구"));
  const auth = authenticate("figma3", "figma123")!;
  const params = new URLSearchParams({ course: courseConfig.id, session: session.id, section: "33" });
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-23"), null);
  assert.equal(resolveViewerLocation(auth, params, () => false, "2026-12-24")?.index, 32);
});
