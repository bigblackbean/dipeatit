import { aiDesignMaterialsUrl, aiDesignSlides, type AiDesignSlide } from "./slides";
import { LessonCodeBlock } from "../session-06/lesson-code-block";
import { GitLessonDiagram } from "./git-lesson-diagram";
import base from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import styles from "../session-09/vibe-lesson-slide.module.css";
import local from "./ai-design-lesson-slide.module.css";

type Panel = AiDesignSlide["panels"][number];

function PanelContent({ panel }: { panel: Panel }) {
  return <section className={styles.panel}>
    <h3>{panel.title}</h3>
    {panel.lines.map((line, index) => <p key={index}>{line}</p>)}
  </section>;
}

function ButtonComparison({ slide }: { slide: AiDesignSlide }) {
  const labels = ["로그인", "회원가입", "저장"];
  const consistent = slide.sourcePage === 26;
  return <div className={`${styles.cards} ${styles.compare}`}>
    {slide.panels.map((panel, side) => <section className={styles.panel} key={panel.title}>
      <h3>{panel.title}</h3>
      {panel.lines.map(line => <p key={line}>{line}</p>)}
      <div className={local.examples}>
        {labels.map((label, i) => <div className={local.example} key={label}>
          <span>{label} 화면</span>
          <span className={`${local.demoButton} ${!consistent && !side ? local[`variant${i}`] : ""}`} style={{ backgroundColor: consistent && side ? "#059669" : consistent || side ? "#2563EB" : undefined }}>{label}</span>
        </div>)}
      </div>
    </section>)}
  </div>;
}

function SignupExample({ panels }: { panels: Panel[] }) {
  return <div className={local.signupLayout}>
    <div className={local.signup} aria-label="회원가입 화면 예시">
      <h3>회원가입</h3>
      <div>이메일<span className={local.field}>example@email.com</span></div>
      <div>비밀번호<span className={local.field}>••••••••</span></div>
      <div>가입 경로<span className={local.field}>선택해주세요　▾</span></div>
      <div>☐ 이용약관에 동의합니다</div>
      <span className={local.demoButton}>회원가입</span>
    </div>
    <PanelContent panel={panels[0]} />
  </div>;
}

function Body({ slide }: { slide: AiDesignSlide }) {
  const { kind, panels } = slide;
  if (kind === "cover") return <div className={local.coverLink}><a className={base.materialLink} href={aiDesignMaterialsUrl} target="_blank" rel="noopener noreferrer">10회차 수업자료 (Google Drive) ↗</a></div>;
  if (kind === "diagram" && slide.diagram) return <>
    <GitLessonDiagram diagram={slide.diagram} />
    <div className={local.gitPanels}>{panels.map(panel => <PanelContent key={panel.title} panel={panel} />)}</div>
  </>;
  if (kind === "buttons") return <ButtonComparison slide={slide} />;
  if (kind === "signup") return <SignupExample panels={panels} />;
  if (kind === "flow") return <ol className={styles.flow}>{panels.map(panel => <li key={panel.title}><PanelContent panel={panel} /></li>)}</ol>;
  if (kind === "list") return <ol className={styles.list}>{panels.map((panel, i) => <li key={panel.title}>
    <span>{String(i + 1).padStart(2, "0")}</span><h3>{panel.title}</h3><div>{panel.lines.map(line => <p key={line}>{line}</p>)}</div>
  </li>)}</ol>;
  if (kind === "code") return <div className={local.codeLayout}>
    <div className={styles.code}><LessonCodeBlock code={slide.code ?? ""} language={slide.codeLabel ?? "CODE"} /></div>
    <div className={styles.promptSidebar}>{panels.map(panel => <PanelContent key={panel.title} panel={panel} />)}</div>
  </div>;
  return <div className={`${styles.cards} ${kind === "compare" ? styles.compare : ""}`}>{panels.map(panel => <PanelContent key={panel.title} panel={panel} />)}</div>;
}

export function AiDesignLessonSlide({ slide, number }: { slide: AiDesignSlide; number: number }) {
  const cover = slide.kind === "cover";
  const diagram = slide.kind === "diagram" && Boolean(slide.diagram);
  return <div className={base.container}>
    <article className={`${base.slide} ${styles.slide} ${local.slide} ${cover ? styles.cover : ""}`} data-figma3-ai-design-slide={slide.id}>
      <header className={base.header}>
        <p className={base.eyebrow}>FIGMA 3 · SESSION 10　 /　 {slide.eyebrow}</p>
        <h2>{slide.title}</h2>
        {slide.summary && <p className={styles.summary}>{slide.summary}</p>}
      </header>
      <div className={`${styles.content} ${diagram ? local.gitContent : ""}`}>
        <Body slide={slide} />
        {slide.note && <p className={styles.note}>{slide.note}</p>}
        {slide.sources && <div className={local.sources}>{slide.sources.map((url, i) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">공식 참고자료 {slide.sources!.length > 1 ? i + 1 : ""} ↗</a>)}</div>}
      </div>
      <footer className={base.footer}><span>FIGMA 3 · AI DESIGN SYSTEM</span><span>{String(number).padStart(2, "0")} / {aiDesignSlides.length}</span></footer>
    </article>
  </div>;
}
