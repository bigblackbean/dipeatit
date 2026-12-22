import { vibeSlides, type VibeSlide } from "./slides";
import { LessonCodeBlock } from "../session-06/lesson-code-block";
import base from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import styles from "./vibe-lesson-slide.module.css";

type Panel = VibeSlide["panels"][number];

function PanelContent({ panel }: { panel: Panel }) {
  return <section className={styles.panel}>
    <h3>{panel.title}</h3>
    {panel.lines.map((line, i) => <p key={i}>{line}</p>)}
  </section>;
}

function Flow({ panels }: { panels: Panel[] }) {
  return <ol className={styles.flow}>{panels.map((panel, i) => <li key={i}>
    <PanelContent panel={panel} />
  </li>)}</ol>;
}

function MockScreen({ page, panel }: { page: number; panel: Panel }) {
  return <div className={styles.mockScreen} aria-label="학습 계획 서비스 화면 예시">
    <div className={styles.mockTop}>AI 학습 계획 도우미</div>
    <h3>{panel.title}</h3>
    {page === 39 ? <>
      <p>{panel.lines[0]}</p>
      {[["TOEIC 800", "30일", 32], ["SQLD 합격", "45일", 18]].map(([name, duration, percent]) => <div className={styles.planCard} key={name}>
        <strong>{name}</strong><small>{duration} · 진행 {percent}%</small>
        <div className={styles.track}><i style={{ width: `${percent}%` }} /></div>
      </div>)}
      <small>새로운 목표를 추가해보세요</small><div className={styles.cta}>+ 새 계획 만들기</div>
    </> : page === 40 ? <>
      {panel.lines.slice(0, 4).map(line => {
        const [label, value] = line.split("|").map(v => v.trim());
        return <div className={styles.mockField} key={label}><span>{label}</span><strong>{value}</strong></div>;
      })}
      <small>{panel.lines[4]}</small><div className={styles.cta}>계획 생성</div>
    </> : <>
      <div className={styles.weekGrid}>{["기초 문법·어휘", "유형 학습", "문제 풀이", "실전 모의고사"].map((label, i) => <div key={label}><small>{i + 1}주차</small><strong>{label}</strong></div>)}</div>
      {panel.lines.slice(2, 4).map(line => <div key={line} className={styles.planCard}>{line}</div>)}
      <div className={styles.cta}>계획 수정　·　다시 생성　·　저장</div>
    </>}
  </div>;
}

function Body({ slide }: { slide: VibeSlide }) {
  const { kind, panels } = slide;
  if (kind === "divider") return null;
  if (kind === "flow") return <Flow panels={panels} />;
  if (kind === "flowcards") {
    if (slide.sourcePage === 18) return <>
      <div className={styles.architecture}>
        <PanelContent panel={panels[0]} /><span>↔</span><PanelContent panel={panels[1]} /><span>↔</span>
        <div className={styles.branch}>{panels.slice(2, 4).map(p => <PanelContent key={p.title} panel={p} />)}</div>
      </div>
      <div className={styles.cards}>{panels.slice(4).map(p => <PanelContent key={p.title} panel={p} />)}</div>
    </>;
    const split = slide.sourcePage === 16 ? 5 : 4;
    return <><Flow panels={panels.slice(0, split)} /><div className={styles.cards}>{panels.slice(split).map(p => <PanelContent key={p.title} panel={p} />)}</div></>;
  }
  if (kind === "prompt") return <div className={styles.promptLayout}>
    {panels.length > 0 && <div className={styles.promptSidebar}>{panels.map(p => <PanelContent key={p.title} panel={p} />)}</div>}
    <div className={styles.code}><LessonCodeBlock code={slide.prompt ?? ""} language={slide.promptLabel ?? "PROMPT"} /></div>
  </div>;
  if (kind === "table") return <table className={styles.table}>
    <thead><tr>{[panels[0].title, ...panels[0].lines].map((x, i) => <th scope="col" key={i}>{x}</th>)}</tr></thead>
    <tbody>{panels.slice(1).map(p => <tr key={p.title}><th scope="row">{p.title}</th>{p.lines.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
  </table>;
  if (kind === "mock") return <div className={styles.mockLayout}>
    <MockScreen page={slide.sourcePage} panel={panels[0]} />
    <div className={styles.promptSidebar}>{panels.slice(1).map(p => <PanelContent key={p.title} panel={p} />)}</div>
  </div>;
  if (kind === "responsive") return <div className={styles.cards}>{panels.map((p, i) => <section key={p.title} className={styles.panel}>
    <h3>{p.title}</h3>
    <div className={`${styles.responsiveFrame} ${i ? styles.mobile : ""}`}><div>계획 목록</div><div>생성 폼 / 상세 결과</div></div>
    {p.lines.map(line => <p key={line}>{line}</p>)}
  </section>)}</div>;
  if (kind === "components") return <div className={styles.cards}>{panels.map((p, i) => <section key={p.title} className={styles.panel}>
    <h3>{p.title}</h3><div className={styles.componentSample}>{i === 0 ? <><span className={styles.cta}>Button</span><span className={styles.disabled}>Disabled</span></> : i === 1 ? <span className={styles.sampleField}>학습 목표</span> : i === 2 ? <span className={styles.sampleField}>기간 선택　⌄</span> : <><span>☐ 미선택</span><span>☑ 선택</span></>}</div>
    {p.lines.map(line => <p key={line}>{line}</p>)}
  </section>)}</div>;
  if (kind === "list") return <ol className={styles.list}>{panels.map((p, i) => <li key={p.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{p.title}</h3><div>{p.lines.map((line, j) => <p key={j}>{line}</p>)}</div></li>)}</ol>;
  return <div className={`${styles.cards} ${kind === "chips" ? styles.chips : ""} ${panels.length === 3 ? styles.three : ""} ${panels.length > 4 ? styles.dense : ""} ${kind === "compare" ? styles.compare : ""}`}>
    {panels.map(p => <PanelContent key={p.title} panel={p} />)}
  </div>;
}

export function VibeLessonSlide({ slide }: { slide: VibeSlide }) {
  const divider = slide.kind === "divider";
  const cover = slide.kind === "cover";
  return <div className={base.container}>
    <article className={`${base.slide} ${styles.slide} ${cover || divider ? styles.cover : ""}`} data-figma3-vibe-slide={slide.id}>
      <header className={base.header}>
        <p className={base.eyebrow}>FIGMA 3 · SESSION 09　 /　 {slide.eyebrow}</p>
        <h2>{slide.title}</h2>
        {slide.summary && <p className={styles.summary}>{slide.summary}</p>}
      </header>
      <div className={styles.content}><Body slide={slide} />{slide.note && <p className={styles.note}>{slide.note}</p>}</div>
      <footer className={base.footer}><span>FIGMA 3 · AI / VIBE CODING · 2026.12 기준</span><span>{String(slide.sourcePage).padStart(2, "0")} / {vibeSlides.length}</span></footer>
    </article>
  </div>;
}
