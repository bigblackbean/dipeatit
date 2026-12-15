import { thumbnailHtml } from "./thumbnail-example";

export type LessonPanel = {
  title: string;
  lines?: string[];
  code?: string;
  language?: string;
};

export type DevModeSlide = {
  id: string;
  sourcePage: number | null;
  eyebrow: string;
  title: string;
  summary?: string;
  panels?: LessonPanel[];
  points?: string[];
  note?: string;
  table?: [string, string][];
  thumbnail?: boolean;
  flow?: { title: string; lines: string[] }[];
  fullCode?: string;
};

// Source: Figma_DevMode_HTML_CSS_교육자료.pptx, 26 slides in original order.
// The final slide adds the complete standalone HTML requested for the thumbnail exercise.
const lessons: Omit<DevModeSlide, "id">[] = [
  {
    sourcePage: 1, eyebrow: "FIGMA × WEB", title: "Figma Dev Mode에서 HTML/CSS까지",
    summary: "디자인 정보가 코드로 해석되는 과정을 이해하는 실습형 강의",
    flow: [
      { title: "Figma", lines: ["Frame · Auto Layout"] },
      { title: "해석", lines: ["구조 · 의미 · 레이아웃"] },
      { title: "HTML/CSS", lines: ["Markup · Flexbox · Token"] },
      { title: "Browser", lines: ["렌더링된 UI"] },
    ],
  },
  {
    sourcePage: 2, eyebrow: "CONCEPT", title: "전체 흐름: 디자인이 코드가 되는 과정",
    flow: [
      { title: "Figma 디자인", lines: ["Frame · Layer", "Auto Layout · Style"] },
      { title: "개발자 해석", lines: ["영역 · 의미", "레이아웃 · 재사용"] },
      { title: "HTML + CSS", lines: ["Semantic HTML", "Flexbox · Token"] },
      { title: "Browser", lines: ["DOM + CSSOM", "화면 렌더링"] },
    ],
    note: "핵심: Figma의 값을 ‘복사’하는 것이 아니라, 디자인의 의도와 구조를 ‘해석’해 코드로 옮깁니다.",
  },
  {
    sourcePage: 3, eyebrow: "DEV MODE", title: "Figma Dev Mode는 무엇인가?",
    summary: "디자인 파일을 ‘개발 관점’으로 읽는 모드",
    panels: [
      { title: "구조와 레이아웃", lines: ["레이어 구조", "Width / Height", "Padding / Gap"] },
      { title: "스타일과 시스템", lines: ["Color / Stroke / Radius", "Typography", "Variables", "Components / Assets", "Code snippets"] },
    ],
    note: "디자인을 직접 수정하기 위한 기능이라기보다, 개발자가 필요한 정보를 검사하고 전달받기 위한 인터페이스에 가깝습니다.",
  },
  {
    sourcePage: 4, eyebrow: "DEV MODE", title: "Dev Mode에서 확인할 정보",
    summary: "디자인을 구현할 때 필요한 정보를 네 가지 묶음으로 생각해봅니다.",
    panels: [
      { title: "LAYOUT · 크기 / 위치 / 정렬", lines: ["Width / Height", "Padding / Gap", "Direction / Alignment"] },
      { title: "STYLE · 색상 / 선 / 효과", lines: ["Fill / Stroke", "Radius", "Shadow / Opacity"] },
      { title: "SYSTEM · 변수 / 컴포넌트", lines: ["Variables", "Component / Instance", "Property"] },
      { title: "ASSET · 이미지 / 아이콘", lines: ["PNG / JPG", "SVG", "Export"] },
    ],
  },
  {
    sourcePage: 5, eyebrow: "EXAMPLE", title: "실습 예제: 강의 썸네일 카드",
    thumbnail: true,
    panels: [{ title: "레이어 구조", language: "LAYER TREE", code: "Thumbnail\n ├─ Image Area\n └─ Content\n     ├─ Category\n     ├─ Title\n     └─ Footer\n         ├─ Meta\n         └─ ArrowButton" }],
    note: "이 구조를 HTML의 의미 구조와 CSS 레이아웃으로 번역합니다.",
  },
  {
    sourcePage: 6, eyebrow: "STRUCTURE", title: "Figma Layer ≠ HTML Tag",
    summary: "레이어 이름과 HTML 태그는 자동으로 1:1 대응하지 않습니다.",
    panels: [
      { title: "FIGMA", language: "LAYER TREE", code: "Frame\n└─ Thumbnail\n   ├─ Image\n   ├─ Category\n   ├─ Title\n   └─ Button" },
      { title: "HTML", language: "HTML", code: '<article class="thumbnail">\n  <img src="thumbnail.svg" alt="강의 이미지">\n  <span class="category">Figma</span>\n  <h2>디자인 시스템 만들기</h2>\n  <button type="button">자세히 보기</button>\n</article>' },
    ],
    note: "개발에서는 ‘이 요소가 어떤 역할을 하는가?’를 먼저 판단한 뒤 적절한 태그를 선택합니다.",
  },
  {
    sourcePage: 7, eyebrow: "MAPPING", title: "Figma 속성 → HTML/CSS 대응",
    table: [
      ["Auto Layout / Horizontal", "display: flex; flex-direction: row;"],
      ["Auto Layout / Vertical", "display: flex; flex-direction: column;"],
      ["Gap / Padding", "gap / padding"],
      ["Fill / Stroke / Radius", "background / border / border-radius"],
      ["Typography", "font-size / line-height / letter-spacing"],
      ["Opacity / Shadow", "opacity / box-shadow"],
      ["Text Layer", "p · span · h1~h6 등 의미에 따라"],
      ["Image Fill", "<img> 또는 background-image"],
    ],
  },
  {
    sourcePage: 8, eyebrow: "MAPPING", title: "속성 하나가 CSS 하나로 고정되지는 않습니다",
    summary: "예: Fill container",
    panels: [
      { title: "상황 A · 부모 너비에 맞추기", language: "CSS", code: ".item {\n  width: 100%;\n}" },
      { title: "상황 B · Flex의 남은 공간 채우기", language: "CSS", code: ".item {\n  flex: 1;\n}" },
    ],
    points: ["같은 Figma 속성도 부모 레이아웃, 형제 요소, 반응형 규칙에 따라 다른 CSS가 더 적절할 수 있습니다."],
    note: "‘숫자 복사’보다 ‘레이아웃 의도 해석’이 더 중요합니다.",
  },
  {
    sourcePage: 9, eyebrow: "LAYOUT", title: "개발하기 어려운 Figma 구조",
    summary: "레이어 이름이 모호하고, 좌표 기반 배치가 많으면 구현 의도가 잘 드러나지 않습니다.",
    panels: [
      { title: "LAYER TREE", language: "TEXT", code: "Frame\n ├ Rectangle 14\n ├ Rectangle 22\n ├ Text 52\n ├ Text 53\n └ Group 19\n    ├ Rectangle\n    └ Vector" },
      { title: "POSITION", language: "CSS", code: "/* x: 32 y: 54 / x: 32 y: 91\n   x: 250 y: 172 */\n\n/* 구현에서 */\nposition: absolute;\nleft: ...;\ntop: ...;" },
    ],
    note: "문제: ‘요소 간 관계’보다 ‘현재 위치’만 남습니다.",
  },
  {
    sourcePage: 10, eyebrow: "LAYOUT", title: "개발하기 좋은 Figma 구조",
    summary: "의미 있는 레이어 이름 + Auto Layout으로 관계를 표현합니다.",
    panels: [
      { title: "LAYER TREE", language: "TEXT", code: "ThumbnailCard\n ├ ThumbnailImage\n └ Content\n    ├ Category\n    ├ Title\n    └ Footer" },
      { title: "CSS", language: "CSS", code: ".card-content {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 20px;\n}" },
    ],
    note: "Auto Layout을 잘 설계하면 개발자가 ‘무엇이 부모이고, 어떤 방향으로, 얼마나 떨어져 있는지’를 바로 이해할 수 있습니다.",
  },
  {
    sourcePage: 11, eyebrow: "PRACTICE", title: "STEP 1. 화면에서 영역부터 찾기",
    thumbnail: true,
    panels: [{ title: "HTML", language: "HTML", code: '<article class="card">\n  ...\n</article>' }],
    note: "질문: ‘이 Frame은 웹에서 어떤 역할을 하는 영역인가?’ 단순한 div인지, article인지, section인지부터 의미를 생각합니다.",
  },
  {
    sourcePage: 12, eyebrow: "PRACTICE", title: "STEP 2. 부모-자식 관계로 나누기",
    panels: [
      { title: "FIGMA", language: "LAYER TREE", code: "Card\n ├ Image\n └ Content" },
      { title: "HTML", language: "HTML", code: '<article class="card">\n  <img class="card-image"\n    src="thumbnail.svg" alt="강의 이미지">\n  <div class="card-content">\n  </div>\n</article>' },
    ],
    note: "Figma의 그룹/프레임 구조를 그대로 복사하는 것이 아니라, ‘콘텐츠 묶음’을 기준으로 적절한 HTML 구조를 만듭니다.",
  },
  {
    sourcePage: 13, eyebrow: "PRACTICE", title: "STEP 3. 콘텐츠의 의미 구조 작성하기",
    panels: [
      { title: "HTML", language: "HTML", code: '<div class="card-content">\n  <span class="category">FIGMA</span>\n  <h2 class="title">\n    Figma 디자인 시스템 완전 정복\n  </h2>\n  <div class="footer">\n    <span>3시간 · 초급</span>\n    <button type="button" aria-label="상세 정보 열기">→</button>\n  </div>\n</div>' },
      { title: "HTML은 모양보다 정보 구조", lines: ["제목인지, 버튼인지, 보조정보인지에 따라 태그와 구조가 달라집니다.", "최종 샘플에서는 상세 영역으로 이동하므로 버튼 대신 링크 <a>를 사용합니다."] },
    ],
  },
  {
    sourcePage: 14, eyebrow: "PRACTICE", title: "STEP 4. Dev Mode의 값을 CSS로 읽기",
    panels: [
      { title: "Content", lines: ["Auto Layout: Vertical", "Padding: 20", "Gap: 12", "Fill: #FFFFFF"] },
      { title: "CSS", language: "CSS", code: ".card-content {\n  display: flex;\n  padding: 20px;\n  flex-direction: column;\n  gap: 12px;\n  background: #fff;\n}" },
    ],
    note: "Figma에 입력한 값이 개발 문법으로 표현됩니다.",
  },
  {
    sourcePage: 15, eyebrow: "LAYOUT", title: "Auto Layout → Flexbox",
    summary: "Figma와 웹 개발의 공통 원리를 연결합니다.",
    panels: [
      { title: "Figma", lines: ["Direction: Horizontal", "Gap: 16", "Padding: 20", "Align: Center"] },
      { title: "CSS", language: "CSS", code: ".row {\n  display: flex;\n  flex-direction: row;\n  gap: 16px;\n  padding: 20px;\n  align-items: center;\n}" },
    ],
    note: "Vertical이면 flex-direction: column;",
  },
  {
    sourcePage: 16, eyebrow: "LAYOUT", title: "Fixed · Hug · Fill을 개발 관점으로 읽기",
    panels: [
      { title: "Fixed · 정해진 크기", language: "CSS", code: "width: 320px;", lines: ["크기가 명확히 고정된 경우"] },
      { title: "Hug contents · 콘텐츠만큼", language: "CSS", code: "width: fit-content;", lines: ["버튼 · 배지처럼 내용 중심"] },
      { title: "Fill container · 남은 공간", language: "CSS", code: "flex: 1; /* 또는 width: 100% */", lines: ["부모 구조에 따라 해석 필요"] },
    ],
    note: "특히 Fill은 부모의 flex/grid 구조를 함께 봐야 정확히 해석할 수 있습니다.",
  },
  {
    sourcePage: 17, eyebrow: "STYLE", title: "Text Style → CSS Typography",
    panels: [
      { title: "Title / Large", lines: ["Font: Noto Sans KR", "Size: 32", "Weight: 700", "Line height: 40", "Letter spacing: 0"] },
      { title: "CSS", language: "CSS", code: '.title {\n  font-family: "Noto Sans KR", sans-serif;\n  font-size: 32px;\n  font-weight: 700;\n  line-height: 40px;\n  letter-spacing: 0;\n}' },
    ],
    note: "Text Style을 디자인 토큰으로 관리하면 코드에서도 일관된 타입 스케일로 확장하기 쉽습니다.",
  },
  {
    sourcePage: 18, eyebrow: "VARIABLES", title: "Figma Variables → CSS Variables",
    panels: [
      { title: "FIGMA VARIABLES", lines: ["color/background/default", "color/text/primary", "spacing/200", "radius/md"] },
      { title: "CSS", language: "CSS", code: ":root {\n  --color-background-default: #ffffff;\n  --color-text-primary: #111111;\n  --spacing-200: 8px;\n  --radius-md: 8px;\n}\n\n/* USE */\n.card {\n  background: var(--color-background-default);\n  border-radius: var(--radius-md);\n}" },
    ],
  },
  {
    sourcePage: 19, eyebrow: "COMPONENT", title: "Figma Component → Code Component",
    panels: [
      { title: "Button Component", lines: ["Size: Small / Medium / Large", "State: Default / Hover / Disabled"] },
      { title: "REACT", language: "JSX", code: '<Button\n  size="medium"\n  disabled={false}\n>\n  확인\n</Button>' },
    ],
    note: "공통점: 둘 다 ‘재사용 가능한 UI 규칙’을 다룹니다. 단, Figma Component가 자동으로 React Component가 되는 것은 아닙니다.",
  },
  {
    sourcePage: 20, eyebrow: "ASSET", title: "Asset 처리: 이미지와 아이콘 전달하기",
    flow: [
      { title: "Figma", lines: ["Arrow Icon"] },
      { title: "Export", lines: ["SVG"] },
      { title: "Project", lines: ["arrow.svg"] },
    ],
    panels: [
      { title: "HTML", language: "HTML", code: '<img src="./arrow.svg" alt="다음">' },
      { title: "JSX", language: "JSX", code: "// React에서는 아이콘을 컴포넌트화할 수도 있습니다.\n<ArrowIcon />" },
    ],
  },
  {
    sourcePage: 21, eyebrow: "LIMIT", title: "Dev Mode 코드를 그대로 붙이면 끝인가요?",
    panels: [
      { title: "Dev Mode가 잘 전달하는 것", lines: ["크기 · 간격", "색상 · 폰트", "Border · Radius · Shadow", "Layout 정보", "Variable · Asset"] },
      { title: "개발자가 추가로 판단할 것", lines: ["HTML 의미 구조", "반응형 · 접근성", "클릭/입력 동작", "데이터 · API · 상태", "라우팅 · 성능 · 컴포넌트 설계"] },
    ],
  },
  {
    sourcePage: 22, eyebrow: "SEMANTIC", title: "같은 모양도 HTML 의미는 달라집니다",
    summary: "Figma에서는 ‘로그인 버튼처럼 보이는 요소’도 행동 목적에 따라 달라집니다.",
    panels: [
      { title: "ACTION · 폼 제출/동작", language: "HTML", code: '<button type="submit">\n  로그인\n</button>' },
      { title: "NAVIGATION · 페이지 이동", language: "HTML", code: '<a href="/login">\n  로그인\n</a>' },
    ],
    note: "개발에서는 보이는 모양뿐 아니라 사용자의 행동 목적을 코드에 반영합니다.",
  },
  {
    sourcePage: 23, eyebrow: "RESPONSIVE", title: "한 화면만으로 반응형 규칙은 완성되지 않습니다",
    flow: [
      { title: "Mobile", lines: ["360px", "1 column"] },
      { title: "Tablet", lines: ["768px", "2 columns"] },
      { title: "Desktop", lines: ["1440px", "3 columns"] },
    ],
    panels: [{ title: "CSS", language: "CSS", code: "@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(2, 1fr); }\n}\n@media (min-width: 1200px) {\n  .grid { grid-template-columns: repeat(3, 1fr); }\n}" }],
  },
  {
    sourcePage: 24, eyebrow: "AI", title: "AI · Vibe Coding에서는 무엇이 달라질까?",
    flow: [
      { title: "Figma", lines: ["정리된 레이어", "Auto Layout", "Variables"] },
      { title: "AI / MCP", lines: ["디자인 구조를 읽고", "코드 생성"] },
      { title: "HTML / React", lines: ["컴포넌트와", "스타일 생성"] },
      { title: "검토 · 수정", lines: ["의미 · 반응형", "접근성 검증"] },
    ],
    note: "Figma 구조가 엉망이면 AI가 생성하는 코드도 불필요한 wrapper · absolute positioning · 중복 스타일이 늘어날 수 있습니다.",
  },
  {
    sourcePage: 25, eyebrow: "ADVANCED", title: "심화 맛보기: Code Connect",
    summary: "디자인 컴포넌트와 실제 코드베이스의 컴포넌트를 연결하는 개념입니다.",
    panels: [
      { title: "Figma", lines: ["Button / Primary / Large", "확인"] },
      { title: "ACTUAL CODE", language: "JSX", code: '<Button\n  variant="primary"\n  size="large"\n>\n  확인\n</Button>' },
    ],
    note: "초급 수업에서는 이런 연결이 가능하다는 개념을 먼저 이해합니다.",
  },
  {
    sourcePage: 26, eyebrow: "PRACTICE", title: "전체 실습 흐름",
    summary: "같은 썸네일을 Figma와 브라우저에서 나란히 비교합니다.",
    thumbnail: true,
    panels: [{ title: "PROCESS · Design → Translate → Browser", lines: ["Figma", "↓ 레이어/레이아웃 확인", "↓ HTML 구조 작성", "↓ CSS 작성", "↓ Browser에서 디자인과 비교"] }],
    note: "다음 장의 전체 코드를 index.html로 저장하면 바로 실행할 수 있습니다.",
  },
  {
    sourcePage: null, eyebrow: "PRACTICE · FULL HTML", title: "썸네일 실습 예제: 전체 HTML 코드",
    summary: "전체 복사 → index.html로 저장 → 브라우저에서 열기. 이미지와 CSS가 모두 포함되어 별도 파일이 필요 없습니다.",
    fullCode: thumbnailHtml,
  },
];

export const devModeSlides: DevModeSlide[] = lessons.map((slide, index) => ({
  ...slide,
  id: `section-${String(index + 1).padStart(2, "0")}`,
}));
