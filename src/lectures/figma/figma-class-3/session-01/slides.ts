export type IntroSlide = { id: string; sourcePage: number | null; eyebrow: string; title: string; body: string[]; images: string[]; reference?: string };

export const introSlides: IntroSlide[] = [
  {
    "sourcePage": 1,
    "title": "Figma UI/UX 디자인",
    "body": [
      "1회차 · UI/UX 디자인의 이해와 Figma 시작하기",
      "2026.12.01 · 19:00–22:00 · 강사 이강희"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-01"
  },
  {
    "sourcePage": 2,
    "title": "전체 10회차 커리큘럼",
    "body": [
      "1. UI/UX와 Figma 시작",
      "2. Auto Layout 기초",
      "3. Auto Layout 심화·썸네일",
      "4. Component 기초",
      "5. Variant와 Properties",
      "6. Community·Plugin·AI",
      "7. Prototype",
      "8. Variables",
      "9. Design System",
      "10. 종합 프로젝트·바이브코딩"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-02"
  },
  {
    "sourcePage": 4,
    "title": "UI/UX 디자인이란?",
    "body": [
      "UI: 사용자와 서비스가 상호작용하는 인터페이스",
      "UX: 서비스를 이용하는 전체 과정에서의 경험",
      "디자인은 화면의 외관과 사용자의 목적 달성을 함께 설계하는 일이다."
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-03"
  },
  {
    "id": "section-04",
    "sourcePage": null,
    "eyebrow": "IN LIFE",
    "title": "생활 속 UI/UX",
    "body": [
      "리모컨은 사용자가 TV를 조작하는 접점입니다.",
      "버튼을 찾고 누르고 원하는 화면을 보는 전체 과정이 사용자 경험입니다."
    ],
    "images": [
      "/lectures/figma-class-2/session-01/page-04-1.png",
      "/lectures/figma-class-2/session-01/page-04-2.png"
    ]
  },
  {
    "id": "section-05",
    "sourcePage": null,
    "eyebrow": "A SIMPLE TEST",
    "title": "좋은 디자인은 예쁜 디자인?",
    "body": [
      "매력적인 UI만으로 좋은 UX가 완성되지는 않습니다.",
      "타겟을 명확하게 설정했는가?",
      "사용자에 대해 이해했는가?",
      "사용자의 패턴 혹은 다음 행동이 명확한가?"
    ],
    "images": [
      "/lectures/figma-class-2/session-01/page-05-1.png"
    ]
  },
  {
    "sourcePage": 6,
    "title": "UI란 무엇인가?",
    "body": [
      "시각 요소: 색상, 이미지, 아이콘, 타이포그래피",
      "상호작용 요소: 버튼, 입력창, 체크박스, 메뉴"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-06"
  },
  {
    "sourcePage": 7,
    "title": "UX란 무엇인가?",
    "body": [
      "쇼핑몰 이용 흐름",
      "서비스 접속 → 상품 탐색 → 상품 비교 → 구매 및 결제 → 구매 완료",
      "각 단계에서 느끼는 편리함, 불편함, 만족감이 UX에 해당한다."
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-07"
  },
  {
    "sourcePage": 8,
    "title": "UI와 UX의 차이",
    "body": [
      "UI: 어떻게 보여주고 조작하게 할 것인가?",
      "UX: 어떤 경험을 제공할 것인가?",
      "UI 결과물: 시안, 컴포넌트 / UX 결과물: 사용자 여정, 사용자 흐름"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-08"
  },
  {
    "sourcePage": 10,
    "title": "UI/UX 디자인 결과물",
    "body": [
      "User Flow: 사용자 이용 흐름 / IA: 정보 구조",
      "Wireframe: 화면 구조 / Mockup: 시각 디자인 / Prototype: 상호작용",
      "Design System: 일관된 디자인 규칙과 구성 요소"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-09"
  },
  {
    "sourcePage": 11,
    "title": "웹과 앱의 차이",
    "body": [
      "웹: 브라우저에서 URL을 통해 접근하는 서비스",
      "앱: 특정 실행 환경에서 동작하는 애플리케이션. 모바일 네이티브 앱은 일반적으로 설치하여 사용한다."
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-10"
  },
  {
    "sourcePage": 12,
    "title": "웹앱이란?",
    "body": [
      "브라우저에서 실행되며 다양한 기능과 상호작용을 제공하는 웹 기반 애플리케이션",
      "예: 브라우저 기반 일정 관리, 협업 도구"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-11"
  },
  {
    "sourcePage": 13,
    "title": "웹 화면의 기본 구조",
    "body": [
      "Header: 상단 영역 / Sidebar: 측면 메뉴",
      "Main: 주요 콘텐츠 / Footer: 하단 정보",
      "Navigation: 화면 이동 메뉴",
      "Header",
      "Sidebar / Main",
      "Footer"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-12"
  },
  {
    "sourcePage": 15,
    "title": "소프트웨어 개발 과정",
    "body": [
      "기획 → 디자인 → 개발 → 테스트 → 배포 → 운영 및 개선",
      "실제 프로젝트에서는 단계가 동시에 진행되거나 반복될 수 있다."
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-13"
  },
  {
    "sourcePage": 16,
    "title": "서비스 제작에 참여하는 직무",
    "body": [
      "PM/PO: 제품 방향 / 서비스 기획자: 요구사항",
      "UX 디자이너: 이용 흐름 / UI 디자이너: 화면",
      "프론트엔드: 화면 구현 / 백엔드: 데이터 및 로직",
      "QA: 품질 검증 / DevOps: 배포·인프라"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-14"
  },
  {
    "sourcePage": 18,
    "title": "프로그램에서 데이터 흐름",
    "body": [
      "사용자 입력 → 프론트엔드 → API 요청 → 백엔드 인증 처리 → 응답 → 성공 또는 실패 화면",
      "디자이너는 기본 화면뿐 아니라 로딩, 오류 상태도 고려한다."
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-15"
  },
  {
    "sourcePage": 19,
    "title": "Figma란?",
    "body": [
      "UI/UX 디자인, 프로토타입, 디자인 시스템 및 협업을 위한 도구",
      "실시간 협업, 클라우드 파일 관리, 재사용 가능한 디자인 요소, 개발 협업",
      "웹 기반의 편리한 협업이 가장 큰 강점",
      "AI를 활용한 협업이 가능한 도구로 확장되고 있습니다.",
      "토론: 디자인의 진입 장벽이 낮아질 때 디자이너의 가치는 어디에 있을까요?"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-16"
  },
  {
    "sourcePage": 20,
    "title": "Figma 인터페이스",
    "body": [
      "Toolbar: 도구 선택 / Pages: 작업 페이지",
      "Layers: 요소 및 계층 / Assets: 컴포넌트 탐색",
      "Canvas: 작업 공간 / Design Panel: 속성 변경 / Prototype Panel: 상호작용 설정"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-17"
  },
  {
    "sourcePage": 21,
    "title": "Figma 인터페이스",
    "body": [
      "Main Menu: 파일 생성, 편집 명령, 레이어 작업과 환경설정을 여는 전체 메뉴",
      "File: 현재 파일의 Pages와 Layers를 탐색하고 파일 이름과 설정을 관리",
      "Agents: AI 에이전트와 대화해 디자인 생성·수정, 반복 작업과 피드백을 요청",
      "Assets: 현재 파일과 연결된 라이브러리의 컴포넌트를 찾아 캔버스에 삽입",
      "Tools: 플러그인·위젯·셰이더·Weave 도구를 검색하고 실행",
      "Variables: 색상·숫자·문자·불리언 값을 만들고 컬렉션과 모드로 관리"
    ],
    "images": [
      "/lectures/figma-class-3/session-01/page-21-1.png"
    ],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "reference": "https://help.figma.com/hc/en-us/articles/360039831974-Explore-the-navigation-bar-and-left-sidebar",
    "id": "section-18"
  },
  {
    "sourcePage": 22,
    "title": "Figma 인터페이스",
    "body": [
      "파일제목",
      "Pages",
      "Layers"
    ],
    "images": [
      "/lectures/figma-class-3/session-01/page-22-1.png"
    ],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-19"
  },
  {
    "sourcePage": 23,
    "title": "Figma 인터페이스",
    "body": [
      "현재 파일 접속 계정",
      "Share(외부 공유)",
      "Design / Prototype",
      "설정"
    ],
    "images": [
      "/lectures/figma-class-3/session-01/page-23-1.png"
    ],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-20"
  },
  {
    "sourcePage": 24,
    "title": "Figma 인터페이스",
    "body": [
      "Position (위치 정보)",
      "Alignment (정렬)",
      "프레임 / 오토레이아웃에서 위치 설정 가능"
    ],
    "images": [
      "/lectures/figma-class-3/session-01/page-24-1.png"
    ],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-21"
  },
  {
    "sourcePage": 25,
    "title": "Figma 인터페이스",
    "body": [
      "Layout",
      "프레임의 종류",
      "Flow (Freeform / Vertical / Horizontal / Grid)",
      "Vertical, Horizontal, Grid 는 오토레이아웃",
      "Clip content – 벗어난 요소의 노출 여부"
    ],
    "images": [
      "/lectures/figma-class-3/session-01/page-25-1.png"
    ],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-22"
  },
  {
    "sourcePage": 26,
    "title": "Figma 인터페이스",
    "body": [
      "Fill – 면을 채움",
      "Stroke – 윤곽선"
    ],
    "images": [
      "/lectures/figma-class-3/session-01/page-26-1.png"
    ],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-23"
  },
  {
    "sourcePage": 27,
    "title": "Figma 파일 구조",
    "body": [
      "File → Page → Section → Frame → Layer",
      "예시: UI Design / Login / Login Screen / Title, Input, Button",
      "별도로 Components, Design System 영역을 관리할 수 있다."
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-24"
  },
  {
    "sourcePage": 28,
    "title": "Frame과 Group",
    "body": [
      "Group: 여러 요소를 묶어 관리",
      "Frame: 독립적인 크기와 속성을 가진 컨테이너",
      "Frame은 배경, Clip Content, Auto Layout 등을 지원한다.",
      "실습: 동일한 도형을 Group과 Frame으로 묶고 크기를 변경한다.",
      "Group",
      "Frame"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-25"
  },
  {
    "sourcePage": 29,
    "title": "정렬과 간격",
    "body": [
      "Alignment: 요소를 일정한 기준선에 맞춘다.",
      "Spacing: 관련 요소의 간격을 일관되게 설정한다.",
      "예시: 좌측 기준선 통일, 입력창 사이 일정한 간격"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-26"
  },
  {
    "sourcePage": 30,
    "title": "타이포그래피와 컬러",
    "body": [
      "Font Family / Size / Weight / Line Height / Letter Spacing / Alignment",
      "컬러는 역할에 따라 Primary, Secondary, Text, Background, Surface, Border, Error, Success로 구분한다.",
      "Primary",
      "Secondary",
      "Text",
      "Background",
      "Surface",
      "Border",
      "Error",
      "Success"
    ],
    "images": [],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-27"
  },
  {
    "sourcePage": 32,
    "title": "실습: 의류 쇼핑 앱 화면 제작",
    "body": [
      "썸네일 제작",
      "쇼핑 앱 예시를 참고해 상품 이미지와 텍스트를 바꿔 완성합니다.",
      "확인: 이미지 비율, 텍스트 위계, 좌측 정렬과 카드 사이 간격을 점검합니다."
    ],
    "images": [
      "/lectures/figma-class-3/session-01/page-32-1.png"
    ],
    "eyebrow": "FIGMA 3 · SESSION 01",
    "id": "section-28"
  }
];
