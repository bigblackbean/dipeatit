import type { Attachment } from "../../../types";

export const guidelineMaterials: Attachment[] = [
  { name: "Bootstrap v6.0 · Breakpoints", url: "https://getbootstrap.com/docs/6.0/layout/breakpoints/" },
  { name: "Bootstrap v6.0 · Containers", url: "https://getbootstrap.com/docs/6.0/layout/containers/" },
  { name: "KRDS · 레이아웃 스타일 가이드", url: "https://www.krds.go.kr/html/site/style/style_05.html" },
];

export const gridPresets = [
  { name: "Small", width: 360, columns: 4, gutter: 16, margin: 16, cards: 1 },
  { name: "Medium", width: 768, columns: 8, gutter: 16, margin: 24, cards: 2 },
  { name: "Large", width: 1024, columns: 12, gutter: 24, margin: 24, cards: 3 },
  { name: "XLarge", width: 1280, columns: 12, gutter: 24, margin: 24, cards: 3 },
] as const;

export function getGridMetrics(preset: typeof gridPresets[number]) {
  const contentWidth = Math.min(1200, preset.width - preset.margin * 2);
  const outerMargin = (preset.width - contentWidth) / 2;
  const columnWidth = (contentWidth - (preset.columns - 1) * preset.gutter) / preset.columns;
  const cardWidth = columnWidth * 4 + preset.gutter * 3;
  return { contentWidth, outerMargin, columnWidth, cardWidth };
}

export type GuidelineSlide = {
  id: string;
  sourcePage: number;
  title: string;
  eyebrow: string;
  summary: string;
  points?: string[];
  cards?: { title: string; lines: string[] }[];
  table?: { headers: string[]; rows: string[][] };
  diagram?: "cover" | "alignment" | "anatomy" | "responsive" | "breakpoints" | "container" | "spans" | "columns" | "maxContent" | "settings" | "wrap" | "spacing";
  code?: string;
  note?: string;
  references?: number[];
};

const standardRows = gridPresets.map(preset => [preset.name, `${preset.width}px`, String(preset.columns), `${preset.gutter}px`, `${preset.margin}px`]);

// Source: 피그마가이드라인.pptx. Preserve its 26 slides in original order.
// Source references verified on 2026-12-17. Bootstrap examples use v6.0 Alpha.
const lessons: Omit<GuidelineSlide, "id" | "sourcePage">[] = [
  {
    eyebrow: "GUIDELINE / GRID SYSTEM", title: "Figma Guideline & Grid System",
    summary: "Bootstrap으로 개념을 이해하고, KRDS로 직접 설계하는 반응형 레이아웃 실습",
    diagram: "cover", note: "Breakpoint → Container → Column → Gutter",
  },
  {
    eyebrow: "ROADMAP", title: "오늘의 학습 흐름",
    summary: "개념 → 기준값 → Figma 적용 → 반응형 실습",
    cards: [
      { title: "01 · Guideline", lines: ["왜 기준선이 필요한가?"] },
      { title: "02 · Bootstrap", lines: ["Breakpoint · Container · Grid"] },
      { title: "03 · KRDS", lines: ["공식 레이아웃 규칙 읽기"] },
      { title: "04 · Figma", lines: ["Layout Grid 직접 설정"] },
      { title: "05 · Practice", lines: ["1·2·3열 반응형 카드"] },
    ],
    note: "핵심은 화면 크기에 따라 레이아웃 규칙이 바뀌는 것입니다.",
  },
  {
    eyebrow: "GUIDELINE", title: "왜 Guideline이 필요한가?",
    summary: "눈대중 배치와 시스템 기반 배치의 차이", diagram: "alignment",
    cards: [
      { title: "눈대중 레이아웃", lines: ["간격과 정렬 기준이 계속 달라짐"] },
      { title: "Grid 기반 레이아웃", lines: ["같은 규칙을 반복해도 정렬이 유지됨"] },
    ],
  },
  {
    eyebrow: "LAYOUT ANATOMY", title: "레이아웃의 기본 구조",
    summary: "Viewport · Screen Margin · Container · Column · Gutter", diagram: "anatomy",
    note: "Viewport는 전체 화면, Container는 콘텐츠 영역, Column은 세로 분할선, Gutter는 칼럼 사이 간격입니다.",
  },
  {
    eyebrow: "RESPONSIVE", title: "반응형 디자인은 크기 축소가 아니다",
    summary: "같은 콘텐츠라도 화면 폭에 따라 구조 규칙이 달라진다", diagram: "responsive",
    note: "Mobile 360px · 1열 / Tablet 768px · 2열 / Desktop 1024px+ · 3열",
  },
  {
    eyebrow: "BREAKPOINT", title: "Breakpoint란?",
    summary: "레이아웃 규칙이 바뀌는 지점", diagram: "breakpoints",
    cards: [
      { title: "기기명으로 외우지 않기", lines: ["768px = iPad로 고정하지 않습니다."] },
      { title: "규칙의 전환점으로 이해하기", lines: ["768px 이상에서 레이아웃 규칙을 변경합니다."] },
    ], references: [0],
  },
  {
    eyebrow: "BOOTSTRAP · V6.0 ALPHA", title: "Bootstrap v6.0 기본 Breakpoints",
    summary: "6개의 기본 구간 · Sass로 커스터마이즈 가능",
    table: { headers: ["Class infix", "기준 너비", "이름"], rows: [
      ["xs (접두어 없음)", "< 576px", "Extra small"], ["sm", "≥ 576px", "Small"],
      ["md", "≥ 768px", "Medium"], ["lg", "≥ 1024px", "Large"],
      ["xl", "≥ 1280px", "Extra large"], ["2xl", "≥ 1536px", "Extra extra large"],
    ] }, note: "Breakpoint는 반응형 규칙이 전환되는 기준입니다. 이 수업의 Bootstrap 수치는 v6.0 Alpha 기준입니다.", references: [0],
  },
  {
    eyebrow: "MOBILE FIRST", title: "Mobile First",
    summary: "작은 화면에서 시작해 필요한 규칙을 점진적으로 추가한다",
    cards: [
      { title: "Base", lines: ["1열 · 100%"] }, { title: "md ≥ 768", lines: ["2열 · 50%"] },
      { title: "lg ≥ 1024", lines: ["3열 · 33.3%"] },
    ],
    code: ".card { width: 100%; }\n@media (min-width: 768px) {\n  .card { width: 50%; }\n}\n@media (min-width: 1024px) {\n  .card { width: 33.333%; }\n}",
    note: "Small → Large. CSS도 Figma 설계도 작은 화면부터 규칙을 쌓아갑니다. 이 예제는 간격을 제외한 비율 설명입니다.", references: [0],
  },
  {
    eyebrow: "CONTAINER", title: "Viewport ≠ Container",
    summary: "화면이 넓어져도 콘텐츠가 무한히 늘어날 필요는 없다", diagram: "container",
    note: "Viewport 1920px / Container 1440px. 남는 공간은 좌우 auto margin으로 배분해 가독성·정렬 안정성·요소 간 관계를 유지합니다.", references: [1],
  },
  {
    eyebrow: "BOOTSTRAP · CONTAINER", title: "Bootstrap Container 3가지",
    summary: "기본 컨테이너 · 반응형 컨테이너 · Fluid 컨테이너",
    cards: [
      { title: ".container", lines: ["Breakpoint마다 max-width 적용", "max-width가 단계적으로 증가"] },
      { title: ".{bp}:container", lines: ["지정 breakpoint 전까지 width: 100%", "예: .lg:container"] },
      { title: ".container-fluid", lines: ["모든 breakpoint에서 width: 100%", "항상 화면 전체 폭 사용"] },
    ], references: [1],
  },
  {
    eyebrow: "BOOTSTRAP · CONTAINER", title: "Bootstrap .container의 Max-width",
    summary: "화면이 커질수록 단계적으로 컨테이너가 넓어진다",
    table: { headers: ["Viewport", "Container max-width"], rows: [
      ["< 576px", "100%"], ["≥ 576px", "540px"], ["≥ 768px", "720px"],
      ["≥ 1024px", "960px"], ["≥ 1280px", "1200px"], ["≥ 1536px", "1440px"],
    ] }, note: "PPT와 동일한 Bootstrap v6.0 Alpha 공식 문서의 수치입니다.", references: [1],
  },
  {
    eyebrow: "12-COLUMN GRID", title: "왜 12 Column을 많이 사용할까?",
    summary: "다양한 비율로 나누기 쉬운 숫자이기 때문", diagram: "spans",
    note: "6 + 6 / 4 + 4 + 4 / 3 + 6 + 3. 12는 2·3·4·6으로 나누기 쉽습니다.",
  },
  {
    eyebrow: "FLUID COLUMN", title: "Column은 고정 픽셀이 아니라 비율이다",
    summary: "Container가 변하면 Column 폭도 함께 변한다", diagram: "columns",
    note: "Container 1200px / 12 Columns, 768px / 8 Columns, 360px / 4 Columns. Width는 유연하게, Gutter와 Margin은 규칙적으로 유지합니다.", references: [2],
  },
  {
    eyebrow: "FIGMA MAPPING", title: "개발 개념을 Figma로 번역하기",
    summary: "무엇을 어디에 설정하는지 연결하면 Grid가 쉬워진다",
    table: { headers: ["개발 개념", "Figma 설정"], rows: [
      ["Breakpoint", "Frame Size"], ["Container", "Content Area"],
      ["Columns", "Layout Grid / Columns"], ["Gutter", "Gutter"], ["Screen Margin", "Offset / Margin"],
    ] }, note: "Figma는 개발 규칙을 시각적으로 설계하는 도구입니다.",
  },
  {
    eyebrow: "BOOTSTRAP → KRDS", title: "Bootstrap → KRDS",
    summary: "원리는 같고, 디자인 시스템마다 값이 다르다",
    table: { headers: ["개념", "Bootstrap", "KRDS"], rows: [
      ["Breakpoint", "6개 기본 구간", "3~6단계 권장"],
      ["Container", "max-width 단계 적용", "콘텐츠 영역 고정형/가변형"],
      ["Column", "기본 12열 Grid", "small 4~6 / medium 8~12 / large 12~16"],
      ["Gutter", "Grid 간격 시스템", "16~24px 권장"],
      ["Screen Margin", "Container padding 중심", "small 16 / medium·large 24px"],
    ] }, note: "공통 원리: Breakpoint → Content Area → Column → Gutter → Margin", references: [0, 1, 2],
  },
  {
    eyebrow: "KRDS · GRID", title: "KRDS Grid의 3요소",
    summary: "Screen Margin · Column · Gutter",
    cards: [
      { title: "Screen Margin", lines: ["화면 양쪽 가장자리와 콘텐츠 사이", "모바일 최소 16px / 중·대형 최소 24px"] },
      { title: "Column", lines: ["콘텐츠 영역을 수직으로 분할", "small 4~6 / medium 8~12 / large 12~16"] },
      { title: "Gutter", lines: ["Column 사이의 간격", "small 16 / medium·large 16~24px"] },
    ], references: [2],
  },
  {
    eyebrow: "KRDS · BREAKPOINT", title: "KRDS Breakpoints",
    summary: "화면이 커질수록 Column 수와 여백 규칙이 단계적으로 확장된다",
    table: { headers: ["구간", "Viewport", "Column", "Gutter", "최소 Margin"], rows: [
      ["xsmall", "≤ 359px", "4~6", "16px", "16px"], ["small", "≥ 360px", "4~6", "16px", "16px"],
      ["medium", "≥ 768px", "8~12", "16~24px", "24px"], ["large", "≥ 1024px", "12~16", "16~24px", "24px"],
      ["xlarge", "≥ 1280px", "12~16", "16~24px", "24px"], ["xxlarge", "≥ 1440px", "12~16", "16~24px", "24px"],
    ] }, references: [2],
  },
  {
    eyebrow: "KRDS · STANDARD", title: "실습은 KRDS 표준형 스타일로 통일",
    summary: "4개의 Frame으로 핵심 반응형 개념을 연습한다",
    table: { headers: ["이름", "Viewport", "Columns", "Gutter", "최소 Margin"], rows: standardRows },
    note: "KRDS 표준형의 4단계 기준입니다. 최대 콘텐츠 폭은 1200px이며, xsmall은 표준형 최적화 범위에 포함되지 않습니다.", references: [2],
  },
  {
    eyebrow: "KRDS · CONTENT AREA", title: "KRDS 표준형: 최대 콘텐츠 영역 1200px",
    summary: "1248px 이상에서는 최소 좌우 여백 24px과 콘텐츠 최대 폭 1200px을 유지", diagram: "maxContent",
    note: "중앙 정렬 시 1280px에서는 좌우 40px, 1920px에서는 좌우 360px이 됩니다. 24px은 최소 여백이며, 큰 화면에서는 남는 공간이 추가됩니다.", references: [2],
  },
  {
    eyebrow: "PRACTICE · 01", title: "실습 ① Frame 만들기",
    summary: "먼저 4개의 기준 화면을 만들고 이름을 통일한다",
    cards: gridPresets.map(preset => ({ title: `KRDS / ${preset.name}`, lines: [`${preset.width} × 900`, `${preset.columns} Columns`] })),
    note: "높이는 실습 편의를 위해 900px로 통일합니다. 핵심은 Width와 Grid 설정입니다.",
  },
  {
    eyebrow: "PRACTICE · 02", title: "실습 ② Layout Grid 설정",
    summary: "KRDS 표준형 값을 Figma에 입력한다", diagram: "settings",
    note: "Columns는 Stretch로 설정합니다. 1280px Frame에서는 1200px Content Frame을 가운데 놓고 내부 Grid Margin을 0으로 설정하면 실제 외부 여백은 40px입니다.",
    references: [2],
  },
  {
    eyebrow: "PRACTICE · 03", title: "실습 ③ 같은 콘텐츠를 1·2·3열로 배치",
    summary: "Column Span으로 Breakpoint별 카드 수를 바꾼다", diagram: "responsive",
    note: "360 / 4 columns: Card = 4/4 span → 1열 · 768 / 8 columns: Card = 4/8 span → 2열 · 1024+ / 12 columns: Card = 4/12 span → 3열",
  },
  {
    eyebrow: "PRACTICE · 04", title: "실습 ④ Layout Grid + Auto Layout Wrap",
    summary: "Grid는 기준선, Auto Layout은 요소의 실제 반응형 동작", diagram: "wrap",
    note: "Layout Grid는 ‘어디에 맞출 것인가?’, Auto Layout / Wrap은 ‘폭이 줄면 어떻게 재배치할 것인가?’를 설계합니다. Grid만으로 카드가 자동 재배치되지는 않습니다.",
  },
  {
    eyebrow: "KRDS · SPACING", title: "KRDS 8-point Grid System",
    summary: "큰 구조는 Column Grid, 세부 간격은 8pt 기준으로 통일한다", diagram: "spacing",
    cards: [
      { title: "Page Layout", lines: ["Column Grid로 큰 구조 정렬"] },
      { title: "Gap · Padding · Spacing", lines: ["8 · 16 · 24 · 32 · 40 · 48 · 64"] },
    ], references: [2],
  },
  {
    eyebrow: "CHECKLIST", title: "최종 실습 체크리스트",
    summary: "한 화면을 그리는 것이 아니라 규칙을 설계했는지 확인",
    cards: [
      { title: "01 · Frame", lines: ["360 · 768 · 1024 · 1280"] },
      { title: "02 · Grid", lines: ["4 · 8 · 12 · 12 Columns"] },
      { title: "03 · 최소 Margin", lines: ["16 · 24 · 24 · 24px"] },
      { title: "04 · Gutter", lines: ["16 · 16 · 24 · 24px"] },
      { title: "05 · Layout", lines: ["1열 · 2열 · 3열"] },
      { title: "06 · Spacing", lines: ["8pt 기준"] },
    ], note: "화면 크기가 바뀌면 요소의 크기와 함께 레이아웃 규칙도 바꿉니다. 1280px에서는 콘텐츠 폭 1200px 제한도 확인하세요.",
  },
  {
    eyebrow: "REFERENCE", title: "공식문서 Reference",
    summary: "수업에서 사용한 기준값은 아래 공식 문서를 기준으로 구성",
    points: ["Bootstrap v6.0 · Breakpoints", "Bootstrap v6.0 · Containers", "KRDS · Layout Style Guide"],
    references: [0, 1, 2],
    note: "Bootstrap v6.0은 Alpha 버전입니다. 이 강의는 첨부 PPT의 v6.0 기준을 유지하며, 실습 수치는 2026-12-17 공식 문서와 대조했습니다.",
  },
];

export const guidelineSlides: GuidelineSlide[] = lessons.map((slide, index) => ({
  ...slide,
  id: `section-${String(index + 1).padStart(2, "0")}`,
  sourcePage: index + 1,
}));
