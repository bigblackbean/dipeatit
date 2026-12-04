export type ConstraintMode = "leftTop" | "rightTop" | "leftBottom" | "rightBottom" | "leftRight" | "topBottom" | "center" | "scale";
export type ResponsiveSlide = {
  id: string;
  sourcePage: number;
  title: string;
  body: string[];
  constraint?: ConstraintMode;
  diagram?: "wrap" | "columns";
  note?: string;
  image?: string;
  links?: { title: string; url: string }[];
};

export const responsiveMaterialsUrl = "https://drive.google.com/drive/folders/1CRREciav4yKTtpKlv0iD7eITmbRPUF66";

// Source: Figma_3회차_반응형_디자인.pptx. Preserve the 14 source slides in order.
export const responsiveSlides: ResponsiveSlide[] = [
  {
    id: "section-01", sourcePage: 1, title: "3회차. 반응형 디자인",
    body: ["Constraints · Scale · Auto Layout Wrap", "화면 크기가 바뀌어도 자연스럽게 대응하는 UI 만들기"],
  },
  {
    id: "section-02", sourcePage: 2, title: "반응형 디자인이란?",
    body: ["화면이나 컨테이너 크기가 변할 때 UI의 위치, 크기, 배치가 적절하게 바뀌는 디자인.", "의도(기획)에 따라 화면(스크린 사이즈)마다 원하는 화면을 사용자에게 제공하는 것"],
  },
  {
    id: "section-03", sourcePage: 3, title: "Left / Top", constraint: "leftTop",
    body: ["왼쪽과 위쪽의 여백 유지 (기본 설정)"],
    note: "실습: 부모 너비와 높이를 늘려도 좌상단 요소의 위치와 크기가 유지되는지 확인.",
  },
  {
    id: "section-04", sourcePage: 4, title: "Right / Top", constraint: "rightTop",
    body: ["오른쪽과 위쪽의 여백 유지"],
    note: "활용: 닫기 버튼, 알림 아이콘, 상단 우측 메뉴.",
  },
  {
    id: "section-05", sourcePage: 5, title: "Left / Bottom", constraint: "leftBottom",
    body: ["왼쪽과 아래쪽의 여백 유지"],
    note: "활용: 하단 안내 또는 좌측 하단 버튼.",
  },
  {
    id: "section-06", sourcePage: 6, title: "Right / Bottom", constraint: "rightBottom",
    body: ["오른쪽과 아래쪽의 여백 유지"],
    note: "활용: 플로팅 버튼. 부모의 W와 H를 모두 바꾸어 확인.",
  },
  {
    id: "section-07", sourcePage: 7, title: "Left and right", constraint: "leftRight",
    body: ["좌우 여백은 유지하고 너비를 늘린다."],
    note: "활용: 헤더, 입력창, 하단 버튼. 세로는 Top으로 설정.",
  },
  {
    id: "section-08", sourcePage: 8, title: "Top and bottom", constraint: "topBottom",
    body: ["상하 여백은 유지하고 높이를 늘린다."],
    note: "활용: 세로 사이드바. 가로는 Left로 설정.",
  },
  {
    id: "section-09", sourcePage: 9, title: "Center", constraint: "center",
    body: ["부모의 중심 기준 위치를 유지한다."],
    note: "가로·세로 모두 Center. 활용: 중앙 로고 또는 빈 화면 안내.",
  },
  {
    id: "section-10", sourcePage: 10, title: "Scale", constraint: "scale",
    body: ["부모 크기에 대한 상대적인 위치와 크기를 유지한다."],
    note: "가로·세로 모두 Scale. 부모의 가로·세로 비율이 다르게 바뀌면 도형 비율도 달라질 수 있다.",
  },
  {
    id: "section-11", sourcePage: 11, title: "Wrap OFF → Wrap ON", diagram: "wrap",
    body: ["공간이 부족할 때 다음 줄로 이동할 수 있도록 설정한다."],
    note: "동일한 카드 3개. 좁은 Frame에서 Wrap을 켜면 세 번째 카드가 다음 행으로 이동한다.",
  },
  {
    id: "section-12", sourcePage: 12, title: "실습 3. 상품 카드 2열 → 3열", diagram: "columns",
    body: [],
  },
  {
    id: "section-13", sourcePage: 13, title: "숙제. 반응형 상품 썸네일 만들기",
    body: [], image: "/lectures/figma/figma-class-3/session-03/responsive-thumbnail-homework.png",
  },
  {
    id: "section-14", sourcePage: 14, title: "오늘의 정리 및 공식 참고자료",
    body: ["Constraints: 부모 기준 위치와 크기", "Scale: 부모 대비 비율", "Wrap: 공간 부족 시 자동 재배치"],
    links: [
      { title: "Apply constraints to define how layers resize", url: "https://help.figma.com/hc/en-us/articles/360039957734-Apply-constraints-to-define-how-layers-resize" },
      { title: "Use the horizontal and vertical flows in auto layout", url: "https://help.figma.com/hc/en-us/articles/31289464393751-Use-the-horizontal-and-vertical-flows-in-auto-layout" },
      { title: "Guide to auto layout in Figma", url: "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma" },
    ],
  },
];
