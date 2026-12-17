import { guidelineMaterials, guidelineSlides, gridPresets, type GuidelineSlide } from "./slides";
import { GridBoard } from "./grid-board";
import { WrapDemo } from "./wrap-demo";
import { LessonCodeBlock } from "../session-06/lesson-code-block";
import base from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import styles from "./guideline-lesson-slide.module.css";

function Anatomy() {
  return <div className={styles.anatomy}>
    <span>Viewport</span><div className={styles.viewport}>
      <aside>Screen<br />Margin</aside><div className={styles.contentArea}>
        <strong>Container</strong><div className={styles.anatomyColumns}>{Array.from({ length: 6 }, (_, i) => <div key={i}>{i === 0 ? "Column" : i === 2 ? "Column" : ""}</div>)}</div>
        <span>↔ Gutter · Column 사이의 간격</span>
      </div><aside>Screen<br />Margin</aside>
    </div>
  </div>;
}

function ContentWidths({ krds }: { krds: boolean }) {
  return <div className={styles.widthExamples}>
    {(krds ? [1280, 1920] : [1920]).map(viewport => {
      const content = krds ? 1200 : 1440;
      return <figure key={viewport}><figcaption>Viewport {viewport}px · Container {content}px</figcaption>
        <div className={styles.widthTrack}><div style={{ width: `${(viewport - content) / viewport * 50}%` }} /><strong style={{ width: `${content / viewport * 100}%` }}>{content}px CONTENT</strong><div style={{ width: `${(viewport - content) / viewport * 50}%` }} /></div>
        <p>좌우 여백 {(viewport - content) / 2}px씩 · margin-inline: auto</p>
      </figure>;
    })}
  </div>;
}

function Diagram({ kind }: { kind: NonNullable<GuidelineSlide["diagram"]> }) {
  if (kind === "anatomy") return <Anatomy />;
  if (kind === "wrap") return <WrapDemo />;
  if (kind === "container" || kind === "maxContent") return <ContentWidths krds={kind === "maxContent"} />;
  if (kind === "breakpoints") return <div className={styles.breakpoints}>{[[576,"sm"],[768,"md"],[1024,"lg"],[1280,"xl"],[1536,"2xl"]].map(([width, label]) => <div key={width}><strong>{width}px</strong><span>{label}</span></div>)}</div>;
  if (kind === "spans") return <div className={styles.spanRows}>{[[6,6],[4,4,4],[3,6,3]].map((spans, i) => <div key={i}>{spans.map((span, j) => <div key={j} style={{ gridColumn: `span ${span}` }}>{span}</div>)}</div>)}</div>;
  if (kind === "spacing") return <div className={styles.spacing}>{[8,16,24,32,40,48,64].map(value => <div key={value}><i style={{ height: `${value / 8}cqw` }} /><strong>{value}</strong></div>)}</div>;
  if (kind === "alignment") return <div className={styles.alignment}>{[false,true].map(aligned => <div key={String(aligned)}><span>{aligned ? "GRID · 일정한 간격과 정렬" : "FREE · 제각각인 간격과 정렬"}</span><div className={aligned ? styles.aligned : styles.unaligned}>{[0,1,2,3,4,5].map(i => <i key={i} />)}</div></div>)}</div>;
  const cover = kind === "cover";
  const settings = kind === "settings";
  return <div className={`${styles.boards} ${settings ? styles.settingsBoards : ""}`}>
    {(settings ? gridPresets : gridPresets.slice(0, 3)).map(preset => <figure key={preset.width}>
      <figcaption>{cover ? preset.name : `${preset.width}px · ${preset.columns} Columns`}</figcaption>
      <GridBoard preset={preset} cards={cover || kind === "responsive"} />
      <p>{settings ? `Count ${preset.columns} · Gutter ${preset.gutter}px` : cover ? `${preset.width}px · 카드 ${preset.cards}열` : kind === "responsive" ? `Card = 4/${preset.columns} span · ${preset.cards}열` : `Gutter ${preset.gutter}px · 최소 Margin ${preset.margin}px`}</p>
      {settings && <p>최소 Margin {preset.margin}px{preset.width === 1280 ? " · Content 1200px" : ""}</p>}
    </figure>)}
  </div>;
}

export function GuidelineLessonSlide({ slide, number }: { slide: GuidelineSlide; number: number }) {
  const cover = slide.sourcePage === 1;
  return <div className={base.container}>
    <article className={`${base.slide} ${styles.slide} ${cover ? `${base.cover} ${styles.cover}` : ""}`} data-figma3-guideline-slide={slide.id}>
      <header className={base.header}><p className={base.eyebrow}>FIGMA 3 · SESSION 07　 /　 {slide.eyebrow}</p><h2>{slide.title}</h2><p className={styles.summary}>{slide.summary}</p></header>
      <div className={styles.content}>
        {slide.diagram && <Diagram kind={slide.diagram} />}
        {slide.table && <table className={styles.table}><thead><tr>{slide.table.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{slide.table.rows.map((row, index) => <tr key={index}>{row.map((cell, i) => i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>)}</tr>)}</tbody></table>}
        {slide.cards && <div className={`${styles.cards} ${slide.cards.length === 3 ? styles.three : ""} ${slide.cards.length > 4 ? styles.compact : ""}`}>{slide.cards.map(card => <section key={card.title}><h3>{card.title}</h3>{card.lines.map(line => <p key={line}>{line}</p>)}</section>)}</div>}
        {slide.code && <div className={styles.codeArea}><LessonCodeBlock code={slide.code} language="CSS" /></div>}
        {slide.points && <ol className={styles.referenceList}>{slide.points.map((point, i) => <li key={point}><span>{String(i + 1).padStart(2, "0")}</span><a href={guidelineMaterials[i].url} target="_blank" rel="noopener noreferrer">{point} ↗<small>{guidelineMaterials[i].url}</small></a></li>)}</ol>}
        {slide.note && <p className={styles.note}>{slide.note}</p>}
      </div>
      <footer className={`${base.footer} ${styles.footer}`}><span>FIGMA 3 · GUIDELINE / GRID SYSTEM{slide.references && !slide.points && <span className={styles.sources}> · {slide.references.map(index => <a key={index} href={guidelineMaterials[index].url} target="_blank" rel="noopener noreferrer">{index === 2 ? "KRDS" : index === 1 ? "Containers" : "Breakpoints"} ↗</a>)}</span>}</span><span>{String(number).padStart(2, "0")} / {guidelineSlides.length}</span></footer>
    </article>
  </div>;
}
