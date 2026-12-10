import type { Attachment } from "../../../types";

export type DesignSystemSlide = {
  id: string;
  sourcePage: number;
  eyebrow: string;
  title: string;
  body: string[];
  layout?: "cards" | "form" | "flow" | "palette" | "tree";
  groupSize?: number;
  formLabels?: string[];
  flow?: string[];
  tree?: string;
  image?: string;
  note?: string;
};

export const designSystemMaterials: Attachment[] = [
  { name: "UI Colors · 컬러 팔레트 생성", url: "https://uicolors.app/generate/eda4c4?utm_source=chatgpt.com" },
  { name: "Refero Styles · 디자인 시스템 레퍼런스", url: "https://styles.refero.design/" },
  { name: "Material UI · 컴포넌트 가이드", url: "https://mui.com/material-ui/getting-started/" },
];

// Source: Figma 디자인 시스템과 AI 활용.pptx. Preserve all 69 slides in source order.
export const designSystemSlides: DesignSystemSlide[] = [
  {
    "id": "section-01",
    "sourcePage": 1,
    "eyebrow": "FIGMA 3 · SESSION 05",
    "title": "Figma 디자인 시스템과 AI 활용",
    "body": [
      "직접 구축부터 Claude Code·MCP까지",
      "DESIGN SYSTEM"
    ]
  },
  {
    "id": "section-02",
    "sourcePage": 2,
    "eyebrow": "01 / 개념",
    "title": "디자인 시스템이란?",
    "body": [
      "Foundation + 재사용 컴포넌트 + 사용 지침",
      "UI Kit은 요소 모음, 시스템은 관리 규칙까지 포함",
      "변경이 여러 화면에 일관되게 반영되는 구조"
    ]
  },
  {
    "id": "section-03",
    "sourcePage": 3,
    "eyebrow": "01 / 개념",
    "title": "일관성의 효과",
    "body": [
      "같은 목적의 버튼은 같은 형태로 표현",
      "사용자는 패턴을 학습하고 디자이너는 재작업을 줄인다",
      "원본을 변경하면 연결된 인스턴스에 반영된다",
      "AI가 일관된 작업을 진행한다."
    ]
  },
  {
    "id": "section-04",
    "sourcePage": 4,
    "eyebrow": "01 / 개념",
    "title": "디자인 시스템의 구성",
    "body": [
      "Foundation: 색상·글꼴·간격",
      "Component: Button·Input",
      "Pattern: Form · Template: 화면 레이아웃"
    ]
  },
  {
    "id": "section-05",
    "sourcePage": 5,
    "eyebrow": "01 / 개념",
    "title": "토큰의 세 가지 층",
    "body": [
      "blue/600",
      "action/primary",
      "저장",
      "Primitive: blue/600 = #2563EB",
      "Semantic: color/action/primary → blue/600",
      "Component: button/primary/bg → action/primary"
    ]
  },
  {
    "id": "section-06",
    "sourcePage": 6,
    "eyebrow": "01 / 개념",
    "title": "Atomic Design과 조합",
    "body": [
      "다섯 단계의 관계",
      "Atoms: Button, Input, Checkbox, Select",
      "Molecules: FormField, Agreement",
      "Organisms: SignUpForm",
      "Templates: 가입 화면 뼈대",
      "Pages: 최종 회원가입 화면",
      "단계는 일방향 작업 순서가 아니라 부분과 전체를 함께 설계하는 모델이다.",
      "출처: Brad Frost, Atomic Design, Ch. 2",
      "atomicdesign.bradfrost.com/chapter-2/"
    ],
    "image": "/lectures/figma-class-3/session-05/image1.png"
  },
  {
    "id": "section-07",
    "sourcePage": 7,
    "eyebrow": "01 / 개념",
    "title": "실무 레퍼런스",
    "body": [
      "Material Design 3: m3.material.io",
      "Carbon: carbondesignsystem.com",
      "Ant Design: ant.design"
    ]
  },
  {
    "id": "section-08",
    "sourcePage": 8,
    "eyebrow": "01 / 개념",
    "title": "실습 목표 — 회원가입 페이지",
    "body": [
      "하나의 화면을 처음부터 끝까지 제작",
      "필수 입력: 이름, 이메일, 비밀번호, 비밀번호 확인",
      "선택 입력: 직업 (Select)",
      "필수 동의: 이용약관 (Checkbox)",
      "제출: 가입하기 (Primary Button)",
      "Figma 파일: Foundation / Components / Playground"
    ],
    "layout": "form",
    "formLabels": [
      "회원가입",
      "이름  *",
      "이메일  *",
      "비밀번호  *",
      "비밀번호 확인  *",
      "직업 선택  ▾",
      "□  이용약관에 동의합니다",
      "가입하기"
    ]
  },
  {
    "id": "section-09",
    "sourcePage": 9,
    "eyebrow": "02 / Figma 실습",
    "title": "Variables 만들기",
    "body": [
      "캔버스 빈 공간 선택 → Variables 열기",
      "Primitive 컬렉션 만들기 → Color 변수 생성",
      "Semantic 컬렉션에서 실제 값 대신 Alias 연결"
    ]
  },
  {
    "id": "section-10",
    "sourcePage": 10,
    "eyebrow": "02 / Figma 실습 · 네이밍",
    "title": "변수 이름은 값보다 의미를 드러낸다",
    "body": [
      "camelCase",
      "primaryButtonColor",
      "첫 단어 소문자, 이후 첫 글자 대문자",
      "PascalCase",
      "PrimaryButtonColor",
      "모든 단어 첫 글자 대문자",
      "snake_case",
      "primary_button_color",
      "밑줄로 단어 구분",
      "kebab-case",
      "primary-button-color",
      "하이픈으로 단어 구분"
    ],
    "layout": "cards",
    "groupSize": 3
  },
  {
    "id": "section-11",
    "sourcePage": 11,
    "eyebrow": "02 / Figma 실습 · 네이밍",
    "title": "Figma에서는 계층과 단어 구분을 분리한다",
    "body": [
      "Figma 변수 경로",
      "color/action/primary",
      "슬래시(/)로 그룹, 단어는 kebab-case",
      "CSS 변수",
      "--color-action-primary",
      "하이픈으로 평탄화",
      "JS 객체 키",
      "color.action.primary",
      "객체 경로로 접근; camelCase도 선택 가능",
      "컴포넌트 명칭",
      "Button / FormField",
      "PascalCase 사용 예시"
    ],
    "layout": "cards",
    "groupSize": 3
  },
  {
    "id": "section-12",
    "sourcePage": 12,
    "eyebrow": "02 / Figma 실습 · 네이밍",
    "title": "Primitive — 물리적 값과 스케일",
    "body": [
      "color/blue/600",
      "#2563EB",
      "분류 / 색상 계열 / 단계",
      "color/gray/900",
      "#111827",
      "역할 없이 실제 값만 정의",
      "spacing/16",
      "16px",
      "분류 / 수치 또는 스케일",
      "radius/8",
      "8px",
      "같은 값도 목적별 분류 유지"
    ],
    "layout": "cards",
    "groupSize": 3
  },
  {
    "id": "section-13",
    "sourcePage": 13,
    "eyebrow": "02 / Figma 실습 · 네이밍",
    "title": "Semantic — 사용 목적을 이름에 추가",
    "body": [
      "color/action/primary",
      "→ color/blue/600",
      "색상 종류 / 역할 / 강조 수준",
      "color/action/hover",
      "→ color/blue/700",
      "사용 목적과 상태",
      "color/text/primary",
      "→ color/gray/900",
      "색 이름 대신 사용 대상",
      "color/border/focus",
      "→ color/blue/600",
      "같은 값도 다른 역할로 Alias"
    ],
    "layout": "cards",
    "groupSize": 3
  },
  {
    "id": "section-14",
    "sourcePage": 14,
    "eyebrow": "02 / Figma 실습 · 네이밍",
    "title": "Component Token — 컴포넌트 맥락 추가",
    "body": [
      "button/primary/bg/default",
      "→ color/action/primary",
      "컴포넌트 / 타입 / 속성 / 상태",
      "button/primary/bg/hover",
      "→ color/action/hover",
      "상태별 매핑",
      "input/default/border/focus",
      "→ color/border/focus",
      "Input의 구체적인 상태",
      "button/md/padding-x",
      "→ spacing/16",
      "크기와 속성; 필요할 때만 추가"
    ],
    "layout": "cards",
    "groupSize": 3
  },
  {
    "id": "section-15",
    "sourcePage": 15,
    "eyebrow": "02 / Figma 실습 · 네이밍",
    "title": "최종 참조 구조 — 색상 변경 실습",
    "body": [
      "Figma Variables: 값 우클릭 → Create alias → 같은 타입의 참조 변수 선택",
      "실습 샘플은 Primitive 컬렉션에 blue/600처럼 color 접두어를 생략한다. JSON에서는 primitive/blue/600으로 표현된다. Component 토큰은 필요할 때만 추가한다."
    ],
    "layout": "flow",
    "flow": [
      "Primitive",
      "color/blue/600",
      "#2563EB",
      "Semantic",
      "color/action/primary",
      "Alias",
      "Component",
      "button/primary/bg/default",
      "Alias",
      "Instance",
      "가입하기",
      "Fill"
    ]
  },
  {
    "id": "section-16",
    "sourcePage": 16,
    "eyebrow": "02 / Figma 실습 · 네이밍",
    "title": "최종 네이밍 체크리스트",
    "body": [
      "좋은 이름",
      "color/text/on-primary",
      "의미가 명확하고 영어 소문자 통일",
      "피할 이름",
      "blueButton / 색상1",
      "색 변경 시 의미가 어긋나거나 모호",
      "Collection 규칙",
      "Primitive / Semantic / Component",
      "컬렉션으로 층을 구분하고 /로 그룹화",
      "Mode·State 구분",
      "Light/Dark ≠ Default/Hover",
      "Mode는 테마 값, State는 컴포넌트 상태"
    ],
    "layout": "cards",
    "groupSize": 3
  },
  {
    "id": "section-17",
    "sourcePage": 17,
    "eyebrow": "02 / Figma 실습",
    "title": "Primitive 색상 팔레트",
    "body": [
      "blue/600 #2563EB · blue/700 #1D4ED8",
      "gray/900 #111827 · gray/600 #4B5563",
      "gray/400 #9CA3AF · gray/200 #E5E7EB",
      "white #FFFFFF · red/600 #DC2626"
    ],
    "layout": "palette"
  },
  {
    "id": "section-18",
    "sourcePage": 18,
    "eyebrow": "02 / Figma 실습",
    "title": "Semantic 색상 연결",
    "body": [
      "action/primary → blue/600",
      "action/hover → blue/700",
      "text/primary → gray/900 · text/on-primary → white",
      "border/default → gray/400 · status/error → red/600"
    ]
  },
  {
    "id": "section-19",
    "sourcePage": 19,
    "eyebrow": "02 / Figma 실습",
    "title": "Spacing과 Radius",
    "body": [
      "Number 변수: spacing/4, 8, 12, 16, 24, 32",
      "Radius: 4, 8, 12, full(999)",
      "Auto Layout Gap·Padding 및 Corner Radius에 변수 적용"
    ]
  },
  {
    "id": "section-20",
    "sourcePage": 20,
    "eyebrow": "02 / Figma 실습",
    "title": "Typography Styles",
    "body": [
      "Heading/H2: 24/32 Bold",
      "Body/Medium: 14/20 Regular",
      "Label/Medium: 14/20 Semibold",
      "텍스트 선택 → 스타일 생성 → 이름 지정"
    ]
  },
  {
    "id": "section-21",
    "sourcePage": 21,
    "eyebrow": "02 / Figma 실습",
    "title": "변수 연결 테스트",
    "body": [
      "사각형 Fill에서 Semantic 변수 선택",
      "원본 blue/600을 변경하고 결과 확인",
      "테스트 후 원래 값으로 복구"
    ]
  },
  {
    "id": "section-22",
    "sourcePage": 22,
    "eyebrow": "02 / 회원가입 실습",
    "title": "회원가입 Foundation — 입력할 변수",
    "body": [
      "Primitive Color",
      "blue/600 #2563EB · blue/700 #1D4ED8 · gray/900 #111827",
      "Primitive Color",
      "white #FFFFFF · gray/400 #9CA3AF · gray/100 #F3F4F6 · red/600 #DC2626",
      "Semantic Color",
      "action/primary → blue/600; border/default → gray/400",
      "Semantic Color",
      "text/primary → gray/900; background/default → white; status/error → red/600",
      "Number Variables",
      "spacing/4, 8, 12, 16, 24, 32; radius/4, 8, 12"
    ],
    "layout": "cards",
    "groupSize": 2
  },
  {
    "id": "section-23",
    "sourcePage": 23,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 설계 지도",
    "body": [
      "Primary",
      "Secondary",
      "Disabled",
      "Type: Primary / Secondary",
      "Size: Small 32 / Medium 40 / Large 48",
      "State: Default / Hover / Focus / Disabled / Loading"
    ]
  },
  {
    "id": "section-24",
    "sourcePage": 24,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 1 — Auto Layout",
    "body": [
      "← 16px   가입하기   16px →",
      "T로 가입하기 텍스트 생성 → Shift+A",
      "Horizontal, 가운데 정렬, W Hug, H 40",
      "좌우 Padding 16, Gap 8, Radius 8"
    ]
  },
  {
    "id": "section-25",
    "sourcePage": 25,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 2 — 토큰 적용",
    "body": [
      "Fill: action/primary",
      "Label: text/on-primary + Label/Medium",
      "Padding·Gap·Radius 값에 Number 변수 연결"
    ]
  },
  {
    "id": "section-26",
    "sourcePage": 26,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 3 — 컴포넌트 변환",
    "body": [
      "Auto Layout 프레임 선택 → Create component",
      "이름 Button으로 수정",
      "Assets에서 인스턴스를 꺼내 원본과 구분"
    ]
  },
  {
    "id": "section-27",
    "sourcePage": 27,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 4 — Variants",
    "body": [
      "Primary",
      "Secondary",
      "원본 복제 → 두 컴포넌트 선택 → Combine as variants",
      "속성 이름 Type, 값 Primary/Secondary",
      "Secondary는 White Fill + Blue Stroke/Text"
    ]
  },
  {
    "id": "section-28",
    "sourcePage": 28,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 5 — 상태 세분화",
    "body": [
      "Default",
      "Hover",
      "Disabled",
      "Default 복제 → State 속성 추가",
      "Hover: action/hover · Disabled: background/disabled",
      "Focus는 명확한 외곽선, Loading은 중복 실행 방지 규칙"
    ]
  },
  {
    "id": "section-29",
    "sourcePage": 29,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 6 — 크기 확장",
    "body": [
      "Small 32",
      "Medium 40",
      "Large 48",
      "Size 속성 추가: Small/Medium/Large",
      "높이 32/40/48 · 좌우 패딩 12/16/24",
      "수업에서는 Medium 우선 제작하고 나머지 확장"
    ]
  },
  {
    "id": "section-30",
    "sourcePage": 30,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 7 — Component Properties",
    "body": [
      "Label: Text Property를 텍스트 레이어에 연결",
      "Show Icon: Boolean으로 아이콘 가시성 제어",
      "Icon: 중첩 아이콘 인스턴스의 Instance Swap"
    ]
  },
  {
    "id": "section-31",
    "sourcePage": 31,
    "eyebrow": "02 / Figma 실습",
    "title": "Button 8 — 인스턴스 검증",
    "body": [
      "Assets에서 Button을 끌어온다",
      "Type/State/Label을 변경하고 폭 Hug 확인",
      "원본 색상 변경 시 인스턴스도 변경되는지 확인"
    ]
  },
  {
    "id": "section-32",
    "sourcePage": 32,
    "eyebrow": "02 / Figma 실습",
    "title": "Form과 HTML의 관계",
    "body": [
      "form: 입력 요소 전체를 묶는 영역",
      "label, input, textarea, select, button",
      "Figma는 시각 구조를 표현하며 실제 제출은 코드에서 구현"
    ]
  },
  {
    "id": "section-33",
    "sourcePage": 33,
    "eyebrow": "02 / Figma 실습",
    "title": "Input 1 — 기본 상자",
    "body": [
      "이메일을 입력하세요",
      "Placeholder 생성 → Shift+A",
      "Horizontal, W 320, H 44, 좌우 Padding 12",
      "Radius 8, Stroke 1, 텍스트는 Fill"
    ]
  },
  {
    "id": "section-34",
    "sourcePage": 34,
    "eyebrow": "02 / Figma 실습",
    "title": "Input 2 — 색상과 스타일",
    "body": [
      "Fill: background/default",
      "Stroke: border/default · Label: text/secondary",
      "Body/Medium 스타일 적용"
    ]
  },
  {
    "id": "section-35",
    "sourcePage": 35,
    "eyebrow": "02 / Figma 실습",
    "title": "Input 3 — 상태 Variant",
    "body": [
      "Default",
      "Focus",
      "Error",
      "Default / Focus / Filled / Error / Disabled / ReadOnly",
      "Focus: blue Stroke 2 · Error: red Stroke 1",
      "Disabled는 배경과 텍스트 구분, 실제 동작은 코드에서 처리"
    ]
  },
  {
    "id": "section-36",
    "sourcePage": 36,
    "eyebrow": "02 / Figma 실습",
    "title": "Input 4 — 속성과 반응형",
    "body": [
      "Value 또는 Placeholder를 Text Property로 노출",
      "비밀번호 보기 아이콘은 Boolean + Instance Swap",
      "부모 Auto Layout 안에서 Input 너비 Fill container"
    ]
  },
  {
    "id": "section-37",
    "sourcePage": 37,
    "eyebrow": "02 / Figma 실습",
    "title": "FormField 1 — 레이어 구조",
    "body": [
      "Label + Required 표시",
      "Input 인스턴스 + Helper/Error 메시지",
      "Label 그룹과 입력·메시지 그룹 분리"
    ]
  },
  {
    "id": "section-38",
    "sourcePage": 38,
    "eyebrow": "02 / Figma 실습",
    "title": "FormField 2 — 조합하기",
    "body": [
      "전체 Vertical Auto Layout, Gap 8",
      "Input과 메시지 그룹 내부 Gap 4",
      "W 320 → 부모 안에서 Fill, H Hug"
    ]
  },
  {
    "id": "section-39",
    "sourcePage": 39,
    "eyebrow": "02 / Figma 실습",
    "title": "FormField 3 — 속성 노출",
    "body": [
      "Label·Message: Text Property",
      "Required·Show Message: Boolean",
      "State를 Variant로 관리하고 내부 Input 상태 일치"
    ]
  },
  {
    "id": "section-40",
    "sourcePage": 40,
    "eyebrow": "02 / Figma 실습",
    "title": "Checkbox·Radio",
    "body": [
      "☑ 동의합니다",
      "◉ 선택됨",
      "Checkbox 20×20, Radius 4, Checked/Unchecked",
      "Radio 20×20, 원형, Selected/Unselected",
      "Label과 함께 Auto Layout Gap 8로 조합"
    ]
  },
  {
    "id": "section-41",
    "sourcePage": 41,
    "eyebrow": "02 / Figma 실습",
    "title": "Switch — 회원가입 선택 동의 확장",
    "body": [
      "핵심 실습",
      "약관 동의에는 Checkbox 사용. Switch는 필수 가입 요소가 아닌 심화 실습",
      "확장 예시",
      "가입 후 알림 수신 설정: Track 44×24, Thumb 16×16, Padding 4",
      "검증",
      "On/Off Variant·Disabled 상태와 Label Text Property를 적용"
    ],
    "layout": "cards",
    "groupSize": 2
  },
  {
    "id": "section-42",
    "sourcePage": 42,
    "eyebrow": "02 / Figma 실습",
    "title": "Select 제작",
    "body": [
      "직업을 선택하세요     ▾",
      "Trigger: Input과 동일한 높이 44",
      "Chevron 아이콘 및 목록 Item 40px",
      "Closed/Open은 시각 상태, 실제 선택은 코드에서 구현"
    ]
  },
  {
    "id": "section-43",
    "sourcePage": 43,
    "eyebrow": "02 / Figma 실습",
    "title": "Textarea — 회원가입 추가 정보 확장",
    "body": [
      "핵심 실습",
      "기본 가입 폼에는 포함하지 않는다. 필드가 필요한 경우만 추가",
      "확장 예시",
      "자기소개 입력: W320, H100, Padding12, Radius8, Stroke1",
      "재사용",
      "FormField의 Label·Required·Helper/Error 구조와 같은 토큰 사용"
    ],
    "layout": "cards",
    "groupSize": 2
  },
  {
    "id": "section-44",
    "sourcePage": 44,
    "eyebrow": "02 / 회원가입 실습",
    "title": "Atoms — 회원가입에 사용할 컴포넌트",
    "body": [
      "Button",
      "가입하기",
      "H40 · Padding X16 · Radius8",
      "Input",
      "이메일을 입력하세요",
      "H44 · Padding X12 · Radius8",
      "Select",
      "직업을 선택하세요  ▾",
      "H44 · Input 토큰 재사용",
      "Checkbox",
      "□  이용약관 동의",
      "20×20 · Radius4 · Label gap8"
    ],
    "layout": "cards",
    "groupSize": 3
  },
  {
    "id": "section-45",
    "sourcePage": 45,
    "eyebrow": "02 / 회원가입 실습",
    "title": "Molecules — FormField와 약관 동의",
    "body": [
      "FormField / Text",
      "Label + Required + Input instance + Helper/Error, Vertical gap8",
      "FormField / Select",
      "Input 대신 Select instance, Label과 메시지 구조 유지",
      "Agreement",
      "Checkbox instance + 이용약관 문구, Horizontal gap8",
      "속성",
      "Label·Message: Text / Required·Show Message: Boolean",
      "검증",
      "Error 상태에서 메시지와 Input 테두리 동기화, Width Fill"
    ],
    "layout": "cards",
    "groupSize": 2
  },
  {
    "id": "section-46",
    "sourcePage": 46,
    "eyebrow": "02 / Figma 실습",
    "title": "Atomic Design — 회원가입 폼 조합",
    "body": [
      "Atoms",
      "Button, Input, Checkbox, Select: Variables로 색상·간격·Radius 연결",
      "Molecules",
      "FormField = Label + Required + Input/Select + Helper/Error; Agreement = Checkbox + 약관 문구",
      "Organisms",
      "SignUpForm = 이름·이메일·비밀번호·비밀번호 확인·직업·약관 동의·가입 버튼"
    ]
  },
  {
    "id": "section-47",
    "sourcePage": 47,
    "eyebrow": "02 / 회원가입 실습",
    "title": "Organism — SignUpForm 레이어 구조",
    "body": [
      "완성 조건",
      "모든 필드는 인스턴스",
      "Width: Fill container",
      "Height: Hug contents",
      "필수 표시와 오류 문구",
      "가입하기 버튼은 Primary",
      "Figma는 시각 설계, 실제 검증·제출은 코드에서 구현"
    ],
    "layout": "tree",
    "tree": "SignUpForm (Vertical · Gap16 · Padding24)\n  ├ FormField / Name\n  ├ FormField / Email\n  ├ FormField / Password\n  ├ FormField / ConfirmPassword\n  ├ FormField / Job (Select)\n  ├ Agreement (Checkbox)\n  └ Button / Submit"
  },
  {
    "id": "section-48",
    "sourcePage": 48,
    "eyebrow": "02 / Figma 실습",
    "title": "Atomic Design — Template과 Page 완성",
    "body": [
      "Template: 페이지 프레임에 제목, 소개, SignUpForm을 배치한다. 375px 모바일과 1440px PC의 레이아웃을 설계한다.",
      "Page: 실제 가입 문구와 입력 예시, 오류 상태를 적용한다. 인스턴스 연결 유지 및 Fill container를 검증한다.",
      "비밀번호는 실습용 임의 텍스트만 사용"
    ],
    "layout": "form",
    "formLabels": [
      "회원가입",
      "이름  *",
      "이메일  *",
      "비밀번호  *",
      "비밀번호 확인  *",
      "직업 선택  ▾",
      "□  이용약관에 동의합니다",
      "가입하기"
    ]
  },
  {
    "id": "section-49",
    "sourcePage": 49,
    "eyebrow": "03 / Claude",
    "title": "Claude와 Claude Code",
    "body": [
      "Claude: 기획·JSON·Artifacts",
      "Claude Code: 프로젝트 폴더·파일·코드·MCP",
      "Free는 Artifacts 가능, Claude Code는 유료 구독 또는 API 필요"
    ]
  },
  {
    "id": "section-50",
    "sourcePage": 50,
    "eyebrow": "03 / Claude",
    "title": "AI 설계 프롬프트",
    "body": [
      "역할 + 서비스 + 사용자 + 디자인 콘셉트",
      "Foundation, Component, State, 접근성 규칙 요구",
      "기존 값이 있다면 변경 금지, 누락은 질문"
    ]
  },
  {
    "id": "section-51",
    "sourcePage": 51,
    "eyebrow": "03 / Claude",
    "title": "Claude Artifacts 실습",
    "body": [
      "디자인 시스템 가이드 페이지 생성 요청",
      "버튼 크기·상태와 입력 요소 조작 가능하도록 요청",
      "수강생이 직접 만든 시스템과 비교"
    ]
  },
  {
    "id": "section-52",
    "sourcePage": 52,
    "eyebrow": "03 / Claude",
    "title": "AI 결과 평가",
    "body": [
      "색상·간격·상태 일관성",
      "재사용 가능한 구조와 접근성",
      "AI의 제안과 Figma 실제 원본을 구분"
    ]
  },
  {
    "id": "section-53",
    "sourcePage": 53,
    "eyebrow": "04 / JSON 추출",
    "title": "JSON의 역할",
    "body": [
      "JSON은 구조화된 텍스트 데이터",
      "예: action.primary = #2563EB",
      "디자인 값과 이름을 전달하되 동작은 별도 구현"
    ]
  },
  {
    "id": "section-54",
    "sourcePage": 54,
    "eyebrow": "04 / JSON 추출",
    "title": "추출 범위 이해",
    "body": [
      "Variables: 값·Alias·Mode",
      "Styles와 Components: 구조·State·Layout",
      "사용 지침 및 이미지·아이콘은 별도 확보"
    ]
  },
  {
    "id": "section-55",
    "sourcePage": 55,
    "eyebrow": "04 / JSON 추출",
    "title": "플러그인 추출 실습",
    "body": [
      "Figma Community에서 Variables JSON export 검색",
      "컬렉션 선택 → 내보내기 → 원본 파일 보관",
      "Alias/Mode 포함 여부 확인; 플러그인별 결과 상이"
    ]
  },
  {
    "id": "section-56",
    "sourcePage": 56,
    "eyebrow": "04 / JSON 추출",
    "title": "토큰 JSON 읽기",
    "body": [
      "tokens.json에는 컬러·간격·Radius·Typography",
      "Alias는 다른 토큰 경로 참조",
      "실습 파일은 자체 스키마이며 실제 추출 원본과 구분"
    ]
  },
  {
    "id": "section-57",
    "sourcePage": 57,
    "eyebrow": "04 / JSON 추출",
    "title": "컴포넌트와 가이드 파일",
    "body": [
      "components.json: Type, Size, State, layout",
      "guidelines.md: 사용·금지·검수 규칙",
      "추출된 값과 명세에서 수동 정의한 값을 구분"
    ]
  },
  {
    "id": "section-58",
    "sourcePage": 58,
    "eyebrow": "05 / JSON 활용",
    "title": "Claude에 JSON 제공",
    "body": [
      "tokens.json, components.json, guidelines.md 첨부",
      "Projects 지원 계정은 프로젝트 지침으로 등록",
      "Free는 채팅 파일 첨부로 같은 실습 가능"
    ]
  },
  {
    "id": "section-59",
    "sourcePage": 59,
    "eyebrow": "05 / JSON 활용",
    "title": "AI 실습 — 동일한 회원가입 화면 제작",
    "body": [
      "입력 자료",
      "tokens.json + components.json + guidelines.md를 Claude에 첨부",
      "제작 요청",
      "이름·이메일·비밀번호·비밀번호 확인·직업 선택·약관 동의·가입하기를 기존 디자인 시스템으로 구현",
      "검증",
      "Figma 원본과 버튼·폼 상태·간격·반응형을 비교하고 누락된 토큰은 보고"
    ],
    "layout": "cards",
    "groupSize": 2
  },
  {
    "id": "section-60",
    "sourcePage": 60,
    "eyebrow": "05 / JSON 활용",
    "title": "Claude Code 프로젝트 구조",
    "body": [
      "프로젝트 루트에 CLAUDE.md",
      "design-system/ 안에 토큰·컴포넌트·가이드",
      "src/components/에서 동일한 UI를 재사용"
    ]
  },
  {
    "id": "section-61",
    "sourcePage": 61,
    "eyebrow": "05 / JSON 활용",
    "title": "CLAUDE.md 지침",
    "body": [
      "작업 전 디자인 시스템 읽기",
      "하드코딩·중복 컴포넌트 금지",
      "작업 후 변경 사항과 규칙 위반 보고"
    ]
  },
  {
    "id": "section-62",
    "sourcePage": 62,
    "eyebrow": "05 / JSON 활용",
    "title": "코드 재사용과 변경 실습",
    "body": [
      "JSON을 CSS Variables로 변환",
      "React Button/Input/FormField 공통 구현",
      "Primary 변경 시 연결된 모든 화면 검증"
    ]
  },
  {
    "id": "section-63",
    "sourcePage": 63,
    "eyebrow": "06 / MCP",
    "title": "MCP 개념",
    "body": [
      "AI가 Figma 데이터와 기능에 접근하는 연결 규약",
      "JSON은 스냅샷, MCP는 작업 시 도구 호출",
      "연결만으로 자동 양방향 동기화가 되지는 않는다"
    ]
  },
  {
    "id": "section-64",
    "sourcePage": 64,
    "eyebrow": "06 / MCP",
    "title": "Remote MCP 설정",
    "body": [
      "터미널: claude mcp add --transport http figma https://mcp.figma.com/mcp",
      "Claude Code 재시작 후 /mcp → 인증",
      "공식 Figma 플러그인/Skills 사용 권장; 중복 서버 등록 금지"
    ]
  },
  {
    "id": "section-65",
    "sourcePage": 65,
    "eyebrow": "06 / MCP",
    "title": "무료와 유료 기능 비교",
    "body": [
      "Figma Starter: Variables 가능, 팀 라이브러리·추가 Mode 제한",
      "Starter/View/Collab: MCP 읽기 월 최대 20회",
      "Pro/Edu Full·Dev: 일 200회, 분 10회",
      "Claude Free: Artifacts 가능 / Code 불가; Pro 이상 또는 API"
    ],
    "note": "요금제와 사용 한도는 PPT 작성 시점 기준입니다. 실습 전 각 서비스의 공식 문서에서 현재 조건을 확인하세요."
  },
  {
    "id": "section-66",
    "sourcePage": 66,
    "eyebrow": "06 / MCP",
    "title": "MCP 읽기 및 JSON 저장",
    "body": [
      "실습 파일 URL과 특정 Section 링크 제공",
      "get_design_context·get_variable_defs로 조회 범위 확인",
      "조회하지 못한 값은 추측하지 말고 누락 기록"
    ]
  },
  {
    "id": "section-67",
    "sourcePage": 67,
    "eyebrow": "06 / MCP",
    "title": "MCP 실습 — 회원가입 화면을 Figma에 제작",
    "body": [
      "연결",
      "Remote MCP 편집 권한과 use_figma 지원 확인; 복제 파일 URL 제공",
      "재사용",
      "기존 Input, Select, Checkbox, Button 인스턴스로 회원가입 Form 구성; Detach 금지",
      "확인",
      "375px/1440px 프레임 생성, Variables 연결과 Auto Layout 및 원본 유지 검사"
    ],
    "layout": "cards",
    "groupSize": 2
  },
  {
    "id": "section-68",
    "sourcePage": 68,
    "eyebrow": "06 / MCP",
    "title": "MCP 디자인 변경 및 검수",
    "body": [
      "복제 파일에서 Primary 변경 계획 먼저 검토",
      "Alias를 유지하며 변경, Hover/Focus 대비 확인",
      "Figma와 JSON 변경 후 비교; 자동 동기화 아님"
    ]
  },
  {
    "id": "section-69",
    "sourcePage": 69,
    "eyebrow": "07 / 정리",
    "title": "마무리와 과제",
    "body": [
      "Figma: 원본 변수·컴포넌트·폼 1개",
      "JSON 세 파일 + AI 신규 화면 2개 + 검수 기록",
      "공식 문서: developers.figma.com/docs/figma-mcp-server/ · claude.com/pricing"
    ]
  }
];
