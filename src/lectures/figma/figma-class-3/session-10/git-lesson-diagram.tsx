import type { GitDiagram } from "./slides";
import styles from "./ai-design-lesson-slide.module.css";

const blue = "#1954cb";
const ink = "#172033";
const muted = "#667085";
const green = "#078568";
const orange = "#c27b19";

function Node({ x, y, w, h = 66, title, detail, tone = blue, titleSize = 19 }: {
  x: number; y: number; w: number; h?: number; title: string; detail?: string; tone?: string; titleSize?: number;
}) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx="10" fill="white" stroke={tone} strokeWidth="2" />
    <text x={x + w / 2} y={y + (detail ? 26 : h / 2 + 6)} fontSize={titleSize} fontWeight="750" fill={tone} textAnchor="middle">{title}</text>
    {detail && <text x={x + w / 2} y={y + 48} fontSize="15" fill={ink} textAnchor="middle">{detail}</text>}
  </g>;
}

function Arrow({ d, marker, label, x, y, dashed = false }: {
  d: string; marker: string; label?: string; x?: number; y?: number; dashed?: boolean;
}) {
  return <g>
    <path d={d} fill="none" stroke={blue} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? "6 5" : undefined} markerEnd={`url(#${marker})`} />
    {label && <text x={x} y={y} fontSize="15" fontWeight="750" fill={blue} textAnchor="middle" paintOrder="stroke" stroke="#f7f8fa" strokeWidth="5" strokeLinejoin="round">{label}</text>}
  </g>;
}

function Dot({ x, y, label, tone = blue }: { x: number; y: number; label: string; tone?: string }) {
  return <g>
    <circle cx={x} cy={y} r="13" fill="white" stroke={tone} strokeWidth="5" />
    <text x={x} y={y + 5} fontSize="12" fill={tone} fontWeight="750" textAnchor="middle">{label}</text>
  </g>;
}

function Tag({ x, y, text, tone = green }: { x: number; y: number; text: string; tone?: string }) {
  return <g>
    <rect x={x - 58} y={y} width="116" height="30" rx="15" fill={tone} />
    <text x={x} y={y + 20} fill="white" fontSize="15" fontWeight="750" textAnchor="middle">{text}</text>
  </g>;
}

function History({ marker }: { marker: string }) {
  return <>
    <path d="M125 113 H965" stroke={blue} strokeWidth="4" fill="none" markerEnd={`url(#${marker})`} />
    {[
      { x: 145, id: "A", title: "초기 디자인 시스템", detail: "Button / Input" },
      { x: 385, id: "B", title: "토큰 추가", detail: "tokens.json" },
      { x: 625, id: "C", title: "회원가입 구현", detail: "SignupForm.tsx" },
      { x: 865, id: "D", title: "버튼 오류 수정", detail: "Button.tsx" },
    ].map(({ x, id, title, detail }) => <g key={id}>
      <Node x={x - 104} y={20} w={208} title={title} detail={detail} />
      <line x1={x} y1="86" x2={x} y2="100" stroke="#b9c8df" strokeWidth="2" />
      <Dot x={x} y={113} label={id} />
      <text x={x} y="148" fill={muted} fontSize="16" textAnchor="middle">Commit {id}</text>
    </g>)}
    <rect x="165" y="178" width="670" height="43" rx="10" fill="#e9effc" />
    <text x="500" y="205" fontSize="18" fill={ink} fontWeight="650" textAnchor="middle">기록 = 파일 상태 + Commit ID + 작성자·시점 + 변경 메시지</text>
  </>;
}

function Repository({ marker }: { marker: string }) {
  return <>
    <rect x="12" y="118" width="704" height="128" rx="14" fill="#eef3ff" stroke="#b5c9f1" strokeWidth="2" />
    <rect x="750" y="118" width="238" height="128" rx="14" fill="#eef3ff" stroke="#b5c9f1" strokeWidth="2" />
    <rect x="350" y="5" width="300" height="66" rx="14" fill="#1954cb" />
    <text x="500" y="32" fill="white" fontSize="20" fontWeight="750" textAnchor="middle">REMOTE REPOSITORY</text>
    <text x="500" y="54" fill="white" fontSize="15" textAnchor="middle">GitHub · 팀 공유 이력</text>
    <Arrow marker={marker} d="M546 158 V71" label="push ↑" x={523} y={104} />
    <Arrow marker={marker} d="M614 71 V158" label="fetch ↓" x={656} y={104} />
    <Arrow marker={marker} d="M650 38 H945 V158" label="clone / pull ↓" x={786} y={30} />
    <text x="30" y="143" fontSize="16" fill={ink} fontWeight="750">작업자 A · 내 PC</text>
    <text x="768" y="143" fontSize="16" fill={ink} fontWeight="750">작업자 B · 팀원 PC</text>
    <Node x={30} y={158} w={176} title="Working Tree" detail="파일 수정" tone={green} />
    <Node x={268} y={158} w={166} title="Staging Area" detail="변경 선택" tone={orange} />
    <Node x={496} y={158} w={200} title="Local Repository" detail="Commit 이력" />
    <Node x={768} y={158} w={202} title="Local Repository" detail="팀원의 복제본" />
    <Arrow marker={marker} d="M206 191 H268" label="add" x={237} y={180} />
    <Arrow marker={marker} d="M434 191 H496" label="commit" x={465} y={180} />
    <text x="596" y="240" fontSize="14" fill={muted} textAnchor="middle">pull = fetch + 현재 브랜치에 통합</text>
  </>;
}

function Branch({ marker }: { marker: string }) {
  return <>
    <text x="18" y="48" fill={blue} fontSize="19" fontWeight="750">main</text>
    <text x="18" y="70" fill={muted} fontSize="14">승인 기준</text>
    <path d="M135 62 H963" stroke={blue} strokeWidth="4" fill="none" markerEnd={`url(#${marker})`} />
    <path d="M320 62 C365 62 365 165 410 165 H635 C700 165 700 62 805 62" stroke={green} strokeWidth="4" fill="none" />
    <text x="135" y="159" fontSize="18" fill={green} fontWeight="750">feature/update-primary</text>
    <text x="135" y="181" fontSize="14" fill={muted}>토큰 변경용 작업 브랜치</text>
    <Dot x={135} y={62} label="A" />
    <Dot x={320} y={62} label="B" />
    <Dot x={560} y={62} label="C" />
    <Dot x={805} y={62} label="M" />
    <Dot x={450} y={165} label="D" tone={green} />
    <Dot x={635} y={165} label="E" tone={green} />
    <text x="320" y="30" fill={muted} fontSize="16" textAnchor="middle">브랜치 분기</text>
    <text x="560" y="30" fill={muted} fontSize="16" textAnchor="middle">다른 수정</text>
    <text x="805" y="30" fill={blue} fontSize="16" fontWeight="750" textAnchor="middle">Merge</text>
    <text x="450" y="199" fill={ink} fontSize="15" textAnchor="middle">Primary 토큰 변경</text>
    <text x="635" y="199" fill={ink} fontSize="15" textAnchor="middle">UI 검증·수정</text>
    <Tag x={805} y={88} text="main" tone={blue} />
    <text x="500" y="234" fill={muted} fontSize="15" textAnchor="middle">같은 기준 B에서 분기 → 독립 작업 → 변경 통합 (merge commit을 만드는 예시)</text>
  </>;
}

function PullRequest({ marker }: { marker: string }) {
  return <>
    <Node x={12} y={57} w={172} title="작업 브랜치" detail="feature · Push" />
    <Node x={226} y={57} w={172} title="Pull Request" detail="base: main" />
    <Node x={440} y={57} w={172} title="Review + CI" detail="검토 · 자동 검사" />
    <Node x={654} y={57} w={146} title="승인" detail="조건 충족" tone={green} />
    <Node x={842} y={57} w={146} title="Merge" detail="main 반영" tone={green} />
    <Arrow d="M184 90 H226" marker={marker} />
    <Arrow d="M398 90 H440" marker={marker} />
    <Arrow d="M612 90 H654" marker={marker} />
    <Arrow d="M800 90 H842" marker={marker} />
    <Arrow d="M526 123 V184 H98 V123" marker={marker} dashed label="수정 요청·검사 실패·충돌 → 수정 후 다시 Push" x={312} y={173} />
    <rect x="650" y="153" width="338" height="66" rx="10" fill="#e5f5ef" />
    <text x="819" y="180" fill={green} fontWeight="750" fontSize="17" textAnchor="middle">병합 조건을 통과한 변경만 반영</text>
    <text x="819" y="202" fill={ink} fontSize="14" textAnchor="middle">팀의 보호 규칙으로 자동 검사·리뷰 요구 가능</text>
  </>;
}

function Tags({ marker }: { marker: string }) {
  return <>
    <text x="20" y="95" fill={blue} fontSize="18" fontWeight="750">main</text>
    <path d="M130 90 H974" stroke={blue} strokeWidth="4" fill="none" markerEnd={`url(#${marker})`} />
    {[145, 385, 625, 865].map((x, i) => <Dot key={x} x={x} y={90} label={String.fromCharCode(65 + i)} />)}
    <path d="M145 105 V143 M625 105 V143" stroke={green} strokeWidth="3" fill="none" />
    <Tag x={145} y={143} text="v1.0.0" />
    <Tag x={625} y={143} text="v1.1.0" />
    <Tag x={865} y={17} text="main" tone={blue} />
    <path d="M865 47 V76" stroke={blue} strokeWidth="2" />
    <text x="145" y="199" fill={ink} fontSize="15" textAnchor="middle">첫 승인 버전</text>
    <text x="385" y="137" fill={muted} fontSize="15" textAnchor="middle">중간 작업</text>
    <text x="625" y="199" fill={ink} fontSize="15" textAnchor="middle">기능 추가 승인 버전</text>
    <text x="865" y="137" fill={muted} fontSize="15" textAnchor="middle">최신 작업</text>
    <text x="500" y="232" fill={muted} fontSize="15" textAnchor="middle">브랜치 포인터는 이동하지만 태그는 지정 시점의 Commit을 계속 식별한다.</text>
  </>;
}

function Semver({ marker }: { marker: string }) {
  return <>
    <g transform="translate(311 8)">
      {[["1", "MAJOR"], ["2", "MINOR"], ["3", "PATCH"]].map(([number, name], i) => <g key={name} transform={`translate(${i * 132} 0)`}>
        <rect width="114" height="74" rx="12" fill={i === 0 ? "#e9effc" : i === 1 ? "#e5f5ef" : "#fff3df"} />
        <text x="57" y="36" fontWeight="750" fontSize="34" fill={i === 0 ? blue : i === 1 ? green : orange} textAnchor="middle">{number}</text>
        <text x="57" y="58" fontSize="14" fontWeight="750" fill={ink} textAnchor="middle">{name}</text>
        {i !== 2 && <text x="123" y="35" fontSize="25" fontWeight="750" fill={muted} textAnchor="middle">.</text>}
      </g>)}
    </g>
    <Arrow d="M368 82 V109 H175 V143" marker={marker} />
    <Arrow d="M500 82 V143" marker={marker} />
    <Arrow d="M632 82 V109 H825 V143" marker={marker} />
    <Node x={45} y={143} w={260} title="v2.0.0" detail="호환되지 않는 변경" />
    <Node x={370} y={143} w={260} title="v1.3.0" detail="호환되는 기능 추가" tone={green} />
    <Node x={695} y={143} w={260} title="v1.2.4" detail="호환되는 오류 수정" tone={orange} />
  </>;
}

function Release({ marker }: { marker: string }) {
  return <>
    {[
      { x: 8, title: "Figma", detail: "Outline Variant" },
      { x: 214, title: "Branch + Commit", detail: "feature / tokens / UI" },
      { x: 420, title: "PR #42 + Merge", detail: "검토 · 승인" },
      { x: 626, title: "Tag v1.3.0", detail: "승인 Commit 지정" },
      { x: 832, title: "Release", detail: "배포 기록 연결" },
    ].map((node, i) => <g key={node.title}>
      <Node {...node} y={32} w={160} titleSize={16} tone={i >= 3 ? green : blue} />
      {i < 4 && <Arrow d={`M${node.x + 160} 65 H${node.x + 206}`} marker={marker} />}
    </g>)}
    <path d="M294 98 V134 M500 98 V134 M706 98 V134 M912 98 V134" stroke="#b9c8df" strokeWidth="2" strokeDasharray="5 4" />
    <rect x="214" y="134" width="778" height="72" rx="12" fill="#e9effc" stroke="#b5c9f1" />
    <text x="603" y="161" fill={blue} fontWeight="750" fontSize="18" textAnchor="middle">변경 추적 기록</text>
    <text x="603" y="185" fill={ink} fontSize="16" textAnchor="middle">변경 목적 · 승인 Frame · PR 번호 · 테스트 · Tag · 배포 날짜</text>
  </>;
}

const diagrams = {
  history: { draw: History, label: "프로젝트 상태가 네 개의 Commit으로 기록되는 타임라인" },
  repository: { draw: Repository, label: "작업자 A의 working tree에서 add로 staging area, commit으로 local repository에 기록하고 push로 원격에 공유한다. 원격에서 fetch하고 pull로 통합하며 작업자 B는 clone한다." },
  branch: { draw: Branch, label: "main의 Commit B에서 feature 브랜치가 분기되어 D, E를 기록하고 main의 C와 merge commit M에서 합쳐진다." },
  pr: { draw: PullRequest, label: "작업 브랜치 push, Pull Request, review 및 CI, 승인, merge 흐름. 검토 실패 시 작업 브랜치 수정으로 돌아간다." },
  tags: { draw: Tags, label: "main 브랜치가 최신 Commit D를 가리키고 고정된 태그 v1.0.0과 v1.1.0은 각각 이전 Commit A와 C를 가리킨다." },
  semver: { draw: Semver, label: "v1.2.3의 MAJOR, MINOR, PATCH 변경 시 각각 v2.0.0, v1.3.0, v1.2.4로 변경되는 예시." },
  release: { draw: Release, label: "Figma 승인부터 브랜치와 Commit, PR 및 병합, 버전 태그와 Release를 연결하는 변경 추적 흐름." },
};

export function GitLessonDiagram({ diagram }: { diagram: GitDiagram }) {
  const { draw: Graphic, label } = diagrams[diagram];
  const marker = `git-arrow-${diagram}`;
  return <svg className={styles.gitDiagram} viewBox="0 0 1000 250" role="img" aria-label={label}>
    <defs><marker id={marker} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L9 4.5 L0 9 Z" fill={blue} /></marker></defs>
    <Graphic marker={marker} />
  </svg>;
}
