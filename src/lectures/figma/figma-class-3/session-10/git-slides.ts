import type { AiDesignSlide, GitDiagram } from "./slides";

type Supplement = Omit<AiDesignSlide, "id" | "sourcePage" | "eyebrow" | "kind" | "diagram">;

function gitSlide(diagram: GitDiagram, content: Supplement): AiDesignSlide {
  return { id: "", sourcePage: null, eyebrow: "07 / 운영 · Git 버전 관리", kind: "diagram", diagram, ...content };
}

export const gitSlides = [
  gitSlide("history", {
    title: "Git은 프로젝트의 변경 이력을 관리한다",
    summary: "파일을 복사해 최종본을 여러 개 만드는 대신, 의미 있는 변경을 Commit으로 기록한다.",
    panels: [
      { title: "Git · 버전 관리 도구", lines: ["파일의 스냅샷과 변경 이력, 작업자·시점·메시지를 기록한다."] },
      { title: "GitHub · 협업 플랫폼", lines: ["원격 Git 저장소를 공유하고 PR, 리뷰, 자동 검사, Releases를 관리한다."] },
      { title: "Commit · 기록 단위", lines: ["특정 프로젝트 상태를 식별하는 ID. 이전 상태와 비교하거나 되돌릴 근거가 된다."] },
    ],
    note: "Commit은 작업 기록이다. 모든 Commit이 배포 버전이 되는 것은 아니다.",
    sources: ["https://git-scm.com/book/en/v2/Getting-Started-What-is-Git.html"],
  }),
  gitSlide("repository", {
    title: "로컬 저장소와 원격 저장소는 어떻게 연결되는가?",
    summary: "내 PC에서 작업·선택·기록한 뒤 원격 저장소에 공유하고, 다른 작업자의 이력을 받아온다.",
    panels: [
      { title: "Add → Commit → Push", lines: ["변경을 선택 → 로컬 이력 기록 → 원격 저장소로 공유"] },
      { title: "Fetch / Pull", lines: ["Fetch는 원격 이력만 가져오고, Pull은 받아온 변경을 현재 브랜치에 통합한다."] },
      { title: "Clone", lines: ["원격 저장소와 이력을 처음 내 PC에 복제한다."] },
    ],
    note: "Commit만 해서는 다른 팀원에게 변경이 전달되지 않는다. Push가 별도로 필요하다.",
    sources: ["https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository", "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes"],
  }),
  gitSlide("branch", {
    title: "Branch: 안정적인 기준에서 작업 경로를 분리",
    summary: "main은 승인된 기준 코드로 유지하고, 새 기능이나 디자인 변경은 별도의 브랜치에서 진행한다.",
    panels: [
      { title: "main", lines: ["팀이 정한 안정 기준 브랜치. 보호 규칙으로 직접 Push를 제한할 수 있다."] },
      { title: "feature/update-primary", lines: ["Primary 토큰 수정과 검증을 독립적으로 기록하는 작업 브랜치.", "예: git switch -c feature/update-primary"] },
      { title: "Merge", lines: ["검토가 끝난 변경을 기준 브랜치에 통합. 충돌이 있으면 해결한 뒤 진행한다."] },
    ],
    note: "Git의 브랜치는 별도 폴더 복사본이 아니라 특정 Commit을 가리키며 작업에 따라 이동하는 이름이다.",
    sources: ["https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"],
  }),
  gitSlide("pr", {
    title: "Pull Request: 변경을 병합하기 전에 검토하는 절차",
    summary: "작업 브랜치를 원격에 Push한 뒤, 대상 브랜치(main)에 통합해 달라고 요청한다.",
    panels: [
      { title: "변경 제안", lines: ["목적, 수정 파일, Figma 링크, 변경 전후 스크린샷을 기록한다."] },
      { title: "Review + CI", lines: ["사람의 검토와 토큰 검사, 빌드, 시각 회귀 테스트 결과를 확인한다."] },
      { title: "승인 후 Merge", lines: ["수정 요청이나 충돌을 해결하고 팀의 병합 조건을 만족할 때 통합한다."] },
    ],
    note: "PR은 GitHub의 협업 기능으로, git pull과는 다르다. PR을 만들었다고 자동으로 병합되는 것은 아니다.",
    sources: ["https://docs.github.com/en/pull-requests/get-started/about-pull-requests"],
  }),
  gitSlide("tags", {
    title: "Tag: 배포할 프로젝트 상태에 버전 이름 붙이기",
    summary: "브랜치의 최신 Commit은 계속 바뀌지만, 태그는 일반적으로 지정된 특정 Commit을 고정해 식별한다.",
    panels: [
      { title: "Branch", lines: ["새 Commit이 추가될 때 최신 작업을 가리키는 위치가 이동한다."] },
      { title: "Tag · v1.1.0", lines: ["승인된 특정 Commit에 버전 이름을 붙인다.", "예: 해당 Commit에서 git tag v1.1.0", "공유: git push origin v1.1.0"] },
      { title: "Release", lines: ["태그를 기준으로 변경 설명, 배포용 산출물 등을 묶어 제공하는 기록."] },
    ],
    note: "Tag 생성과 Release 발행은 서로 다르며, 실제 서비스 배포도 별도의 과정이다. 이미 공개한 태그는 임의로 옮기지 않는다.",
    sources: ["https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases"],
  }),
  gitSlide("semver", {
    title: "버전 번호는 변경 범위와 호환성을 전달한다",
    summary: "Semantic Versioning 예시: v1.2.3에서 변경 유형에 따라 올릴 숫자를 결정한다.",
    panels: [
      { title: "MAJOR · v2.0.0", lines: ["기존 Button의 필수 Props 이름 변경처럼 이전 코드와 호환되지 않는 변경"] },
      { title: "MINOR · v1.3.0", lines: ["기존 기능은 유지하며 새로운 Button Variant 또는 컴포넌트 추가"] },
      { title: "PATCH · v1.2.4", lines: ["기존 사용 방식은 유지하며 잘못된 hover 스타일이나 오류 수정"] },
    ],
    note: "버전 기준은 공개된 컴포넌트 API와 토큰 계약의 호환성이다. 단순한 컬러 변경만으로 반드시 특정 버전을 올리는 것은 아니다.",
    sources: ["https://semver.org/"],
  }),
  gitSlide("release", {
    title: "Figma 변경부터 코드 버전과 배포 기록까지 연결",
    summary: "디자인 시스템에 새 Button Variant를 추가하는 경우를 예시로, 승인된 변경의 근거를 한 흐름에 연결한다.",
    panels: [
      { title: "CHANGELOG.md · v1.3.0", lines: ["Added: Button / Outline Variant", "영향 범위: Button, SignupForm, LoginForm"] },
      { title: "PR #42 · 검토 증빙", lines: ["승인된 Figma Frame 링크, tokens.json·Button 변경, 테스트와 비교 화면"] },
      { title: "Release · v1.3.0", lines: ["승인 Commit의 Tag, 변경 내역, 배포 환경과 결과 기록. Figma 상태를 Released로 갱신."] },
    ],
    note: "AI에게 작업 브랜치·변경 범위·완료 기준을 지정하고, 검증과 사람 승인 후 병합·태그·배포 순서로 진행한다.",
  }),
];
