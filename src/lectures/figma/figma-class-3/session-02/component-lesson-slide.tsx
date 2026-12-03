/* eslint-disable @next/next/no-img-element -- Preserve the source figure's intrinsic aspect ratio. */
import { componentSlides, type ComponentSlide } from "./slides";
import styles from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import extra from "./component-lesson-slide.module.css";

function LessonText({ text }: { text: string }) {
  const urlIndex = text.indexOf("help.figma.com/");
  if (urlIndex < 0) return <>{text}</>;
  return <a href={`https://${text.slice(urlIndex)}`} target="_blank" rel="noopener noreferrer">{text.slice(0, urlIndex).trim()} ↗</a>;
}

export function ComponentLessonSlide({ slide, number }: { slide: ComponentSlide; number: number }) {
  const cover = slide.sourcePage === 1;
  const illustrated = slide.examples.length > 0 || slide.images.length > 0;
  return <div className={styles.container}>
    <article className={`${styles.slide} ${extra.slide} ${cover ? `${styles.cover} ${extra.cover}` : ""} ${slide.body.length > 5 ? extra.dense : ""}`} data-figma3-component-slide={slide.id}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>FIGMA 3 · SESSION 02</p>
        <h2>{slide.title}</h2>
      </header>
      {cover ? <div className={`${styles.coverBody} ${extra.coverBody}`}>
        <p>{slide.body[0]}</p><span>{slide.body[1]}</span>
        <div className={styles.materialLinks}><a className={styles.materialLink} href="https://drive.google.com/drive/folders/1qNoKLWaaQcW2y-XBx3m0UDJlTPuBDxs1" target="_blank" rel="noopener noreferrer">2회차 수업자료 ↗</a></div>
      </div> : <div className={`${styles.content} ${illustrated ? styles.split : ""}`}>
        {illustrated && <div className={`${styles.visual} ${extra.visual}`}>
          {slide.images.map(src => <img key={src} src={src} alt="좋아요, 브랜드명, 추천, 옵션, 뱃지에 컴포넌트 속성을 적용하는 상품 카드 예시" />)}
          {slide.examples.length > 0 && <div className={extra.examples} aria-label="예시">
            <span>COMPONENT · EXAMPLE</span>
            {slide.examples.map((text, index) => <div key={`${index}-${text}`}>{text}</div>)}
          </div>}
        </div>}
        <ol className={`${styles.points} ${extra.points}`}>
          {slide.body.map((text, index) => <li key={`${index}-${text}`}><span className={styles.marker}>{String(index + 1).padStart(2, "0")}</span><p><LessonText text={text} /></p></li>)}
        </ol>
      </div>}
      <footer className={styles.footer}><span>FIGMA 3 · COMPONENT / INSTANCE</span><span>{String(number).padStart(2, "0")} / {componentSlides.length}</span></footer>
    </article>
  </div>;
}
