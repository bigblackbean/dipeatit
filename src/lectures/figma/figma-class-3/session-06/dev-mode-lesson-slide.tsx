import { devModeSlides, type DevModeSlide } from "./slides";
import { LessonCodeBlock } from "./lesson-code-block";
import base from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import styles from "./dev-mode-lesson-slide.module.css";

function ThumbnailExample() {
  return <div className={styles.thumbnail} aria-label="강의 썸네일 카드 시각 예시">
    <div className={styles.thumbnailImage}><span>▤</span>강의 이미지</div>
    <div className={styles.thumbnailContent}>
      <span className={styles.category}>FIGMA</span>
      <h3>Figma 디자인 시스템<br />완전 정복</h3>
      <div className={styles.thumbnailFooter}><span>3시간 · 초급</span><span className={styles.arrow} aria-hidden="true">→</span></div>
    </div>
  </div>;
}

export function DevModeLessonSlide({ slide, number }: { slide: DevModeSlide; number: number }) {
  const cover = slide.sourcePage === 1;
  return <div className={base.container}>
    <article className={`${base.slide} ${styles.slide} ${cover ? `${base.cover} ${styles.cover}` : ""}`} data-figma3-dev-mode-slide={slide.id}>
      <header className={base.header}>
        <p className={base.eyebrow}>FIGMA 3 · SESSION 06　 /　 {slide.eyebrow}</p>
        <h2>{slide.title}</h2>
        {slide.summary && <p className={styles.summary}>{slide.summary}</p>}
      </header>
      <div className={styles.content}>
        {slide.flow && <ol className={`${styles.flow} ${cover ? styles.coverFlow : ""}`}>
          {slide.flow.map((step, index) => <li key={step.title}>
            <span className={styles.step}>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>{step.lines.map(line => <p key={line}>{line}</p>)}
          </li>)}
        </ol>}
        {slide.table && <table className={styles.table}>
          <thead><tr><th scope="col">Figma</th><th scope="col">HTML / CSS</th></tr></thead>
          <tbody>{slide.table.map(([figma, css]) => <tr key={figma}><th scope="row">{figma}</th><td><code>{css}</code></td></tr>)}</tbody>
        </table>}
        {(slide.thumbnail || slide.panels) && <div className={styles.stage}>
          {slide.thumbnail && <ThumbnailExample />}
          {slide.panels && <div className={`${styles.panels} ${slide.panels.length === 1 ? styles.single : ""} ${slide.panels.length === 3 ? styles.three : ""}`}>
            {slide.panels.map((panel, index) => <section key={`${slide.id}-${index}`} className={styles.panel}>
              <h3>{panel.title}</h3>
              {panel.code && <LessonCodeBlock code={panel.code} language={panel.language ?? "CODE"} />}
              {panel.lines && <ul>{panel.lines.map(line => <li key={line}>{line}</li>)}</ul>}
            </section>)}
          </div>}
        </div>}
        {slide.fullCode && <LessonCodeBlock key={slide.id} code={slide.fullCode} language="HTML" downloadable />}
        {slide.points && <ul className={styles.points}>{slide.points.map(line => <li key={line}>{line}</li>)}</ul>}
        {slide.note && <p className={styles.note}>{slide.note}</p>}
      </div>
      <footer className={`${base.footer} ${styles.footer}`}><span>FIGMA 3 · DEV MODE / HTML / CSS</span><span>{String(number).padStart(2, "0")} / {devModeSlides.length}</span></footer>
    </article>
  </div>;
}
