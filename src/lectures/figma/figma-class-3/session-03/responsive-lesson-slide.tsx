/* eslint-disable @next/next/no-img-element -- Keep the complete source homework figure at its intrinsic ratio. */
import { responsiveMaterialsUrl, responsiveSlides, type ResponsiveSlide } from "./slides";
import styles from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import extra from "./responsive-lesson-slide.module.css";

function ResizeDiagram({ slide }: { slide: ResponsiveSlide }) {
  const columns = slide.diagram === "columns";
  const wrap = slide.diagram === "wrap";
  return <div className={`${extra.comparison} ${wrap ? extra.wrap : ""} ${columns ? extra.columns : ""}`} aria-label={`${slide.title} 비교`}>
    {[false, true].map(after => <figure key={String(after)} className={after ? extra.after : extra.before}>
      <figcaption>{columns ? (after ? "480px → 3열" : "320px → 2열") : `${after ? "변경 후" : "변경 전"}${wrap ? (after ? " · Wrap ON" : " · Wrap OFF") : ""}`}</figcaption>
      <div className={`${extra.frame} ${slide.constraint ? extra[slide.constraint] : extra.cards}`}>
        {slide.constraint ? <div className={extra.element} /> : Array.from({ length: columns ? 6 : 3 }, (_, i) => <div className={extra.card} key={i}><span>{String(i + 1).padStart(2, "0")}</span></div>)}
      </div>
    </figure>)}
  </div>;
}

export function ResponsiveLessonSlide({ slide, number }: { slide: ResponsiveSlide; number: number }) {
  const cover = slide.sourcePage === 1;
  const diagram = Boolean(slide.constraint || slide.diagram);
  return <div className={styles.container}>
    <article className={`${styles.slide} ${extra.slide} ${cover ? `${styles.cover} ${extra.cover}` : ""}`} data-figma3-responsive-slide={slide.id}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>FIGMA 3 · SESSION 03</p>
        <h2>{slide.title}</h2>
      </header>
      {cover ? <div className={`${styles.coverBody} ${extra.coverBody}`}>
        <p>{slide.body[0]}</p><span>{slide.body[1]}</span>
        <div className={styles.materialLinks}><a className={styles.materialLink} href={responsiveMaterialsUrl} target="_blank" rel="noopener noreferrer">3회차 수업자료 ↗</a></div>
      </div> : diagram ? <div className={extra.diagramContent}>
        {slide.body.map(line => <p className={extra.description} key={line}>{line}</p>)}
        <ResizeDiagram slide={slide} />
        {slide.note && <p className={extra.note}>{slide.note}</p>}
      </div> : slide.image ? <div className={extra.homework}>
        <img src={slide.image} alt="160px, 200px, 320px 너비에 맞춰 이미지, 상품명, 가격, 할인율, 평점, 구매 버튼의 크기와 배치가 달라지는 헤드폰 상품 카드 예시" />
      </div> : <div className={`${styles.content} ${extra.textContent}`}>
        <ol className={`${styles.points} ${slide.links ? extra.summaryPoints : ""}`}>
          {slide.body.map((line, index) => <li key={line}><span className={styles.marker}>{String(index + 1).padStart(2, "0")}</span><p>{line}</p></li>)}
        </ol>
        {slide.links && <nav className={extra.references} aria-label="Figma 공식 도움말">
          <p>Figma 공식 도움말 · 링크 클릭</p>
          {slide.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.title} ↗</a>)}
        </nav>}
      </div>}
      <footer className={styles.footer}><span>FIGMA 3 · RESPONSIVE DESIGN</span><span>{String(number).padStart(2, "0")} / {responsiveSlides.length}</span></footer>
    </article>
  </div>;
}
