export type ComponentSlide = { id: string; sourcePage: number; title: string; body: string[]; examples: string[]; images: string[] };

// Source: Figma_2회차_컴포넌트와_인스턴스.pptx, one section per slide.
export const componentSlides: ComponentSlide[] = [
  {
    "id": "section-01",
    "sourcePage": 1,
    "title": "컴포넌트와 인스턴스",
    "body": [
      "Figma UI/UX 디자인 · 2회차",
      "재사용 가능한 UI를 만들고 관리하는 방법"
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-02",
    "sourcePage": 2,
    "title": "왜 컴포넌트가 필요할까?",
    "body": [
      "동일한 버튼을 20개 복사하면 디자인 변경 시 20개를 수정해야 한다.",
      "복사본은 원본과 자동으로 연결되지 않는다.",
      "컴포넌트를 사용하면 공통 규칙을 한곳에서 관리할 수 있다."
    ],
    "examples": [
      "일반 복사: 각각 수정",
      "컴포넌트: 원본 수정 → 연결된 UI 반영"
    ],
    "images": []
  },
  {
    "id": "section-03",
    "sourcePage": 3,
    "title": "컴포넌트란?",
    "body": [
      "반복 사용되는 UI의 구조와 디자인을 정의하는 재사용 가능한 원본이다.",
      "버튼, 입력창, 아이콘, 카드, 내비게이션 등에 사용한다.",
      "Main component는 공통 디자인의 기준이다."
    ],
    "examples": [
      "Button",
      "Input",
      "Card",
      "Navigation"
    ],
    "images": []
  },
  {
    "id": "section-04",
    "sourcePage": 4,
    "title": "인스턴스란?",
    "body": [
      "인스턴스는 Main component와 연결된 사용본이다.",
      "원본의 속성과 구조를 상속하지만 필요한 내용은 개별 수정할 수 있다.",
      "원본 수정은 해당 속성을 재정의하지 않은 연결된 인스턴스에 반영된다.",
      "쉽게 복제본이라고 생각하면 된다."
    ],
    "examples": [
      "◆ 원본 버튼",
      "◇ 로그인",
      "◇ 회원가입"
    ],
    "images": []
  },
  {
    "id": "section-05",
    "sourcePage": 5,
    "title": "레이어 아이콘 구분",
    "body": [
      "Main component: 채워진 다이아몬드 계열 아이콘",
      "Instance: 윤곽선 다이아몬드 아이콘",
      "Component set: 여러 다이아몬드 형태",
      "색과 아이콘은 편집기 버전에 따라 다를 수 있다."
    ],
    "examples": [
      "◆ Main",
      "◇ Instance",
      "❖ Set"
    ],
    "images": []
  },
  {
    "id": "section-06",
    "sourcePage": 6,
    "title": "Frame, Group, Component 비교",
    "body": [
      "Group: 여러 레이어를 묶는 용도",
      "Frame: 독립적인 레이아웃 컨테이너",
      "Component: 원본과 사용본의 연결을 통한 재사용",
      "Auto Layout은 배치 규칙, Component는 재사용 규칙이다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-07",
    "sourcePage": 7,
    "title": "컴포넌트 생성하기",
    "body": [
      "1. 버튼 배경과 텍스트를 선택하여 Frame으로 묶는다.",
      "2. 우클릭 → Create component를 실행한다.",
      "3. 이름을 Button/Base로 설정한다.",
      "단축키: Windows Ctrl+Alt+K / Mac Option+Command+K"
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-08",
    "sourcePage": 8,
    "title": "인스턴스 생성 방법 1: Assets",
    "body": [
      "1. 왼쪽 Assets 탭을 열고 로컬 컴포넌트를 찾는다.",
      "2. Button/Base를 검색한다.",
      "3. 캔버스로 드래그하여 인스턴스를 삽입한다.",
      "레이어에서 인스턴스 아이콘을 확인한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-09",
    "sourcePage": 9,
    "title": "인스턴스 생성 방법 2: 복제",
    "body": [
      "Main component를 복제하면 인스턴스를 만들 수 있다.",
      "기존 인스턴스를 복제하면 같은 원본에 연결된 인스턴스가 추가된다.",
      "일반 Frame 복제와 연결 여부가 다르므로 레이어 아이콘을 확인한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-10",
    "sourcePage": 10,
    "title": "실습 1. 원본과 연결 확인",
    "body": [
      "Button/Base를 만들고 인스턴스 3개를 배치한다.",
      "원본의 배경색과 모서리 반경을 변경한다.",
      "연결된 인스턴스의 변경 결과를 확인한다."
    ],
    "examples": [
      "원본: Button",
      "인스턴스 A",
      "인스턴스 B",
      "인스턴스 C"
    ],
    "images": []
  },
  {
    "id": "section-11",
    "sourcePage": 11,
    "title": "Override란?",
    "body": [
      "인스턴스에서 특정 속성을 개별적으로 수정하는 것을 Override라고 한다.",
      "텍스트, 색상, 이미지 등 변경 가능한 속성이 있다.",
      "변경한 속성은 원본 수정 후에도 유지될 수 있다.",
      "변경하지 않은 속성은 원본의 업데이트를 받는다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-12",
    "sourcePage": 12,
    "title": "Override 실험",
    "body": [
      "인스턴스 A의 텍스트를 로그인으로 변경한다.",
      "인스턴스 B의 배경색을 변경한다.",
      "원본 텍스트와 배경색을 바꾸고 각 결과를 비교한다."
    ],
    "examples": [
      "A: 텍스트 유지",
      "B: 색상 유지",
      "C: 원본 변경 반영"
    ],
    "images": []
  },
  {
    "id": "section-13",
    "sourcePage": 13,
    "title": "원본 찾기와 돌아오기",
    "body": [
      "인스턴스를 선택하고 우클릭 또는 인스턴스 메뉴에서 Go to main component를 선택한다.",
      "원본을 수정한 후 사용 화면으로 돌아가 변경 여부를 확인한다.",
      "공통 수정은 원본에서, 개별 콘텐츠 수정은 인스턴스에서 진행한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-14",
    "sourcePage": 14,
    "title": "Reset과 Detach의 차이",
    "body": [
      "Reset: 개별 수정 사항을 초기화하고 원본과의 연결을 유지한다.",
      "Detach: 원본과의 연결을 끊고 일반 Frame으로 전환한다.",
      "Detach 이후 원본 변경은 반영되지 않는다.",
      "구조 변경이 필요할 때도 속성이나 Slot을 먼저 검토한다."
    ],
    "examples": [
      "Reset → 연결 유지",
      "Detach → 연결 해제"
    ],
    "images": []
  },
  {
    "id": "section-15",
    "sourcePage": 15,
    "title": "인스턴스 교체하기",
    "body": [
      "인스턴스를 선택한 후 오른쪽 인스턴스 선택 메뉴에서 다른 컴포넌트를 고른다.",
      "예: Navigation/Home을 Navigation/Search로 교체한다.",
      "Figma는 호환되는 Override를 유지하려 시도하지만 항상 유지되는 것은 아니다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-16",
    "sourcePage": 16,
    "title": "Component Properties란?",
    "body": [
      "인스턴스에서 변경할 항목을 오른쪽 패널에 명시하는 기능이다.",
      "원본에서 속성을 만들고 관련 레이어에 연결한다.",
      "사용자는 인스턴스에서 노출된 속성을 쉽게 조작한다.",
      "속성 노출 자체는 다른 편집을 금지하는 권한 설정이 아니다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-17",
    "sourcePage": 17,
    "title": "컴포넌트 속성 5가지",
    "body": [
      "Variant: 유형·상태·크기 선택",
      "Text: 문구 변경",
      "Boolean: 레이어 표시 여부",
      "Instance swap: 내부 인스턴스 교체",
      "Slot: 내부 콘텐츠 추가·배치 영역",
      "각 속성은 해결하려는 문제에 따라 선택한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-18",
    "sourcePage": 18,
    "title": "Variant란?",
    "body": [
      "동일한 역할의 UI가 가질 수 있는 여러 형태를 하나의 Component set으로 관리한다.",
      "예: 버튼의 Type, Size, State",
      "각 Variant는 실제 Main component이며 속성값 조합으로 구분된다."
    ],
    "examples": [
      "Primary",
      "Secondary",
      "Disabled"
    ],
    "images": []
  },
  {
    "id": "section-19",
    "sourcePage": 19,
    "title": "Variant 만드는 방법",
    "body": [
      "1. 서로 다른 버튼 Main component를 생성한다.",
      "2. 함께 선택하고 Combine as variants를 실행한다.",
      "3. Property 이름을 Type으로 변경한다.",
      "4. 각 Variant 값을 Primary, Secondary로 설정한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-20",
    "sourcePage": 20,
    "title": "Variant 다중 속성",
    "body": [
      "Type: Primary / Secondary",
      "Size: Small / Medium",
      "State: Default / Disabled",
      "모든 조합을 만들면 2 × 2 × 2 = 8개가 된다. 필요한 조합만 설계하고 중복 값은 피한다."
    ],
    "examples": [
      "Primary / S / Default",
      "Primary / M / Disabled",
      "Secondary / S / Default"
    ],
    "images": []
  },
  {
    "id": "section-21",
    "sourcePage": 21,
    "title": "Variant와 상태 설계",
    "body": [
      "Default: 기본 상태",
      "Hover: 포인터가 올라간 상태",
      "Pressed: 눌린 상태",
      "Disabled: 사용 불가 상태",
      "Focused: 키보드 포커스 상태",
      "Variant 제작만으로 실제 상호작용이 생기지는 않는다. Prototype 또는 개발에서 별도로 구현한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-22",
    "sourcePage": 22,
    "title": "Text Property",
    "body": [
      "인스턴스에서 수정할 문자열을 속성으로 노출한다.",
      "원본 내부의 텍스트 레이어 선택 → Text 영역의 속성 연결 메뉴 → Create property.",
      "이름 Label, 기본값 확인을 지정한다.",
      "인스턴스를 선택하여 Label을 수정한다."
    ],
    "examples": [
      "Label = 로그인",
      "Label = 다음",
      "Label = 저장"
    ],
    "images": []
  },
  {
    "id": "section-23",
    "sourcePage": 23,
    "title": "Boolean Property",
    "body": [
      "레이어의 표시/숨김을 True/False로 제어한다.",
      "원본의 아이콘 레이어 선택 → Appearance의 속성 연결 메뉴 → Boolean 생성.",
      "이름 Show icon, 기본값 True를 설정한다.",
      "색상 변경이나 두 디자인 간 전환은 Boolean 자체의 역할이 아니다."
    ],
    "examples": [
      "True: + 추가",
      "False: 추가"
    ],
    "images": []
  },
  {
    "id": "section-24",
    "sourcePage": 24,
    "title": "Instance Swap Property",
    "body": [
      "원본 안에 포함된 인스턴스를 다른 컴포넌트로 교체한다.",
      "먼저 아이콘 원본을 여러 개 만들고 버튼 안에 아이콘 인스턴스를 넣는다.",
      "내부 인스턴스를 선택해 Instance swap 속성을 연결한다.",
      "인스턴스에서 Icon 속성으로 다른 아이콘을 선택한다."
    ],
    "examples": [
      "Icon = +",
      "Icon = 검색",
      "Icon = 화살표"
    ],
    "images": []
  },
  {
    "id": "section-25",
    "sourcePage": 25,
    "title": "Preferred instances",
    "body": [
      "Instance swap의 추천 교체 목록을 구성하는 설정이다.",
      "속성 편집에서 Preferred instances를 지정한다.",
      "예: 버튼에 사용 가능한 Plus, Search, Arrow 아이콘만 추천한다.",
      "추천 목록은 일반적으로 다른 컴포넌트 선택을 완전히 금지하지 않는다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-26",
    "sourcePage": 26,
    "title": "Slot Property (심화)",
    "body": [
      "인스턴스 내부의 특정 영역에 콘텐츠를 추가하거나 재배치할 수 있는 속성이다.",
      "카드 본문, 모달 내용, 가변 길이 목록에 적합하다.",
      "원본 내부 Frame 우클릭 → Convert to slot → 이름 설정.",
      "인스턴스에서 Slot 안에 레이어를 삽입한다."
    ],
    "examples": [
      "고정 제목",
      "Slot: 텍스트 / 이미지 / 리스트",
      "고정 버튼"
    ],
    "images": []
  },
  {
    "id": "section-27",
    "sourcePage": 27,
    "title": "Slot 설정과 주의사항",
    "body": [
      "Slot은 내부 Frame에 적용하며 최상위 컴포넌트 자체에는 연결하지 않는다.",
      "최소·최대 레이어 수, 추천 인스턴스 등의 설정을 검토한다.",
      "Slot의 위치나 Auto Layout 방향 같은 구조 변경은 원본에서 관리한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-28",
    "sourcePage": 28,
    "title": "어떤 속성을 선택할까?",
    "body": [
      "문구만 다르다 → Text",
      "아이콘을 표시하거나 숨긴다 → Boolean",
      "아이콘 종류가 다르다 → Instance swap",
      "버튼의 유형·크기·상태가 다르다 → Variant",
      "내용물의 종류와 개수가 유동적이다 → Slot"
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-29",
    "sourcePage": 29,
    "title": "Nested Component",
    "body": [
      "컴포넌트 안에 다른 컴포넌트의 인스턴스를 포함하는 구조다.",
      "카드 안에 버튼, 아이콘, 배지를 배치할 수 있다.",
      "아이콘 원본을 수정하면 해당 아이콘의 연결된 사용본에 반영된다."
    ],
    "examples": [
      "Card 원본",
      "↳ Icon 인스턴스",
      "↳ Button 인스턴스"
    ],
    "images": []
  },
  {
    "id": "section-30",
    "sourcePage": 30,
    "title": "Expose nested instances",
    "body": [
      "상위 컴포넌트에서 내부 인스턴스의 속성을 노출한다.",
      "상위 원본 선택 → Properties → Expose properties from → Nested instances.",
      "예: 카드 인스턴스만 선택해 내부 버튼 Label을 수정한다.",
      "내부 컴포넌트에 먼저 속성을 설정해야 한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-31",
    "sourcePage": 31,
    "title": "이름과 Assets 관리",
    "body": [
      "슬래시(/)를 사용해 관련 컴포넌트를 계층적으로 분류한다.",
      "예: Icon/Navigation/Home, Icon/Navigation/Search",
      "예: Button, Input, Card",
      "Variant는 Set 이름과 Type·State 등 속성값으로 관리한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-32",
    "sourcePage": 32,
    "title": "실습 2. 아이콘 세트 제작",
    "body": [
      "24 × 24 Frame을 3개 만든다.",
      "Plus, Search, Arrow 아이콘을 간단한 도형으로 제작한다.",
      "각각 컴포넌트로 변환하고 Icon/Plus 등으로 명명한다.",
      "Assets에서 검색하여 사용본을 배치한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-33",
    "sourcePage": 33,
    "title": "실습 3. 버튼 시스템 제작",
    "body": [
      "버튼 2종: Primary, Secondary / 상태 2종: Default, Disabled.",
      "4개 Variant를 만들고 Type, State를 설정한다.",
      "Label(Text), Show icon(Boolean), Icon(Instance swap)을 연결한다.",
      "Auto Layout 미학습자는 제공된 버튼 Frame을 사용한다."
    ],
    "examples": [
      "Primary / Default",
      "Primary / Disabled",
      "Secondary / Default",
      "Secondary / Disabled"
    ],
    "images": []
  },
  {
    "id": "section-34",
    "sourcePage": 34,
    "title": "실습 3. 버튼 속성 검증",
    "body": [
      "인스턴스 4개를 생성한다.",
      "Label을 변경하고 아이콘 표시를 토글한다.",
      "Icon을 Plus에서 Arrow로 교체한다.",
      "Type과 State를 전환하고 원본 수정 반영 여부를 확인한다."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-35",
    "sourcePage": 35,
    "title": "실습 4. 입력창 컴포넌트",
    "body": [
      "Label / 입력 영역 / Helper text로 구성한다.",
      "State: Default, Error 두 Variant를 만든다.",
      "Label과 Placeholder는 Text, Show helper는 Boolean으로 설정한다.",
      "오류 문구와 테두리 색상을 확인한다."
    ],
    "examples": [
      "이메일",
      "이메일 입력",
      "비밀번호",
      "비밀번호 입력",
      "Error",
      "필수 입력입니다"
    ],
    "images": []
  },
  {
    "id": "section-36",
    "sourcePage": 36,
    "title": "실습 5. 1회차 화면에 적용",
    "body": [
      "1회차 로그인 화면을 복제하여 작업한다.",
      "기존 입력창을 Input 인스턴스로 교체한다.",
      "로그인 버튼을 Button 인스턴스로 교체한다.",
      "원본은 Components 영역에 보관한다."
    ],
    "examples": [
      "이메일 입력",
      "비밀번호 입력",
      "로그인 버튼"
    ],
    "images": []
  },
  {
    "id": "section-37",
    "sourcePage": 37,
    "title": "오늘의 최종 검증",
    "body": [
      "원본 버튼의 Radius를 변경하면 사용 화면에도 반영되는가?",
      "로그인과 회원가입 문구가 각각 유지되는가?",
      "아이콘 교체와 표시 여부를 제어할 수 있는가?",
      "오류 상태의 입력창으로 전환할 수 있는가?"
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-38",
    "sourcePage": 38,
    "title": "자주 발생하는 문제",
    "body": [
      "Assets에서 보이지 않음: 실제 Main component인지 확인.",
      "원본 변경 미반영: Detach 또는 Override 여부 확인.",
      "Variant 선택 오류: 속성값 조합 중복 확인.",
      "Swap 불가: 내부 요소가 실제 인스턴스인지 확인."
    ],
    "examples": [],
    "images": []
  },
  {
    "id": "section-39",
    "sourcePage": 39,
    "title": "다양한 속성 활용해서 컴포넌트 만들기",
    "body": [
      "Variant – 좋아요",
      "Text – 브랜드명",
      "Boolean – 추천(별)",
      "Instance swap – 옵션(공용, 남성, 여성)",
      "Slot – 뱃지(단독, 아울렛, 최저가 도전)"
    ],
    "examples": [],
    "images": [
      "/lectures/figma/figma-class-3/session-02/component-properties-example.jpg"
    ]
  },
  {
    "id": "section-40",
    "sourcePage": 40,
    "title": "참고 자료 · Figma 공식 도움말",
    "body": [
      "Components guide: help.figma.com/hc/en-us/articles/360038662654",
      "Component properties: help.figma.com/hc/en-us/articles/5579474826519",
      "Variants: help.figma.com/hc/en-us/articles/360056440594",
      "Slots: help.figma.com/hc/en-us/articles/38231200344599",
      "Instances: help.figma.com/hc/en-us/articles/360039150173"
    ],
    "examples": [],
    "images": []
  }
];
