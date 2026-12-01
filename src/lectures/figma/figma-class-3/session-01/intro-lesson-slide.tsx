/* eslint-disable @next/next/no-img-element -- Original lecture figures use intrinsic aspect ratios. */
import type { IntroSlide } from "./slides";
import { introSlides } from "./slides";
import styles from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import extra from "./intro-lesson-slide.module.css";

function Diagram({ page }: { page: number | null }) {
  if (page === 13 || page === 20) return <div className={styles.workspace}>
    <div>{page === 13 ? "Header · Navigation" : "Toolbar　V　F　R　T"}</div>
    <aside>{page === 13 ? "Sidebar" : <>File<br />Pages<br />Layers<br />Assets</>}</aside>
    <section>{page === 13 ? "Main Content" : "Canvas"}<div>Frame</div></section>
    <aside>{page === 13 ? "Navigation" : <>Design<br />Prototype<br />Layout<br />Fill</>}</aside>
    {page === 13 && <div>Footer</div>}
  </div>;
  if (page === 14 || page === 3) return <div className={styles.phone}>
    <div className={styles.phoneHeader}>9:41　　▰</div><strong>App Bar · MAISON</strong>
    <div className={styles.banner}>Main Content</div><div className={styles.products}>
      {["상품 A", "상품 B"].map(label => <div key={label}><div>{label}</div><p>Product Name</p><b>49,000원</b></div>)}
    </div><div className={styles.tabs}>Home　Search　Cart　Profile</div>
  </div>;
  if (page === 9) return <div className={extra.comparison}>
    <small>개선 전 · 같은 강조</small><div><b>구매</b><b>장바구니</b><b>다른 상품</b></div>
    <small>개선 후 · 행동의 우선순위</small><div><b className={styles.cta}>구매하기</b><span>장바구니</span></div>
  </div>;
  if (page === 28) return <div className={styles.autoLayout}><strong>Group ↔ Frame</strong><div>Group · 레이어 묶음</div><div>Frame · 크기와 배경</div><div>Clip Content · Auto Layout</div></div>;
  return null;
}

export function IntroLessonSlide({ slide, number, total = introSlides.length }: { slide: IntroSlide; number: number; total?: number }) {
  const page = slide.sourcePage;
  const cover = page === 1;
  const diagram = [3, 9, 13, 14, 20, 28].includes(page ?? 0);
  const illustrated = slide.images.length > 0 || diagram;
  const dense = slide.body.length > 6 || page === 21;
  return <div className={styles.container}>
    <article className={`${styles.slide} ${cover ? `${styles.cover} ${extra.cover}` : ""} ${dense ? extra.dense : ""}`} data-figma3-slide={slide.id}>
      <header className={styles.header}><p className={styles.eyebrow}>{slide.eyebrow}</p><h2>{slide.title}</h2></header>
      {cover ? <div className={styles.coverBody}>
        <p>{slide.body[0]}</p><span>{slide.body[1]}</span>
      </div> : <div className={`${styles.content} ${illustrated ? styles.split : ""}`}>
        {illustrated && <div className={`${styles.visual} ${extra.visual} ${slide.title === "생활 속 UI/UX" ? styles.life : ""}`}>
          <Diagram page={page} />
          {slide.images.map((src, index) => <img key={src} src={src} alt={`${slide.title} 예시 ${index + 1}`} />)}
        </div>}
        <ol className={`${styles.points} ${dense ? extra.grid : ""}`}>
          {slide.body.map((line, index) => <li key={`${index}-${line}`}><span className={styles.marker}>{String(index + 1).padStart(2, "0")}</span><p>{line}</p></li>)}
        </ol>
      </div>}
      <footer className={styles.footer}>
        <span>FIGMA 3 · UI / UX{slide.reference && <> · <a href={slide.reference} target="_blank" rel="noopener noreferrer">Figma 공식 가이드 ↗</a></>}</span>
        <span>{String(number).padStart(2, "0")} / {total}</span>
      </footer>
    </article>
  </div>;
}
