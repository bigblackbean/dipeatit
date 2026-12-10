/* eslint-disable @next/next/no-img-element -- Preserve the supplied Atomic Design figure's aspect ratio. */
import { designSystemMaterials, designSystemSlides, type DesignSystemSlide } from "./slides";
import base from "../../figma-class-2/session-01/intro-lesson-slide.module.css";
import styles from "./design-system-lesson-slide.module.css";

function MaterialLinks() {
  return <nav className={base.materialLinks} aria-label="5회차 수업자료">
    {designSystemMaterials.map(material => <a key={material.url} className={base.materialLink} href={material.url} target="_blank" rel="noopener noreferrer">{material.name} ↗</a>)}
  </nav>;
}

function Cards({ lines, size }: { lines: string[]; size: number }) {
  return <div className={styles.cards}>
    {Array.from({ length: Math.ceil(lines.length / size) }, (_, index) => {
      const group = lines.slice(index * size, (index + 1) * size);
      return <section key={index}><h3>{group[0]}</h3>{group.slice(1).map((line, i) => <p key={i}>{line}</p>)}</section>;
    })}
  </div>;
}

function SignUpExample({ labels }: { labels: string[] }) {
  return <div className={styles.form} role="img" aria-label="이름, 이메일, 비밀번호, 직업 선택, 약관 동의로 구성한 회원가입 화면 예시">
    <h3>{labels[0]}</h3>
    {labels.slice(1, 6).map((label, index) => <div className={styles.field} key={index}><span>{label}</span><div>{index === 4 ? "선택하세요　⌄" : index >= 2 ? "••••••••" : index === 1 ? "hello@example.com" : "홍길동"}</div></div>)}
    <p>{labels[6]}</p><div className={styles.submit}>{labels[7]}</div>
  </div>;
}

function ComponentExample({ page }: { page: number }) {
  if (![23,24,27,28,29,35,40].includes(page)) return null;
  const labels = page === 29 ? ["Small 32", "Medium 40", "Large 48"]
    : page === 28 ? ["Default", "Hover", "Disabled"]
    : page === 35 ? ["Default", "Focus", "Error"]
    : page === 40 ? ["☑ 동의합니다", "◉ 선택됨"]
    : page === 24 ? ["← 16px　 가입하기　 16px →"]
    : page === 27 ? ["Primary", "Secondary"] : ["Primary", "Secondary", "Disabled"];
  return <div className={styles.samples} aria-label="컴포넌트 시각 예시">
    {labels.map((label, index) => <div key={label} className={`${page === 35 ? styles.inputSample : styles.buttonSample} ${label === "Disabled" ? styles.disabled : ""} ${label === "Secondary" ? styles.secondary : ""} ${label === "Hover" ? styles.hover : ""} ${label === "Focus" ? styles.focus : ""} ${label === "Error" ? styles.error : ""}`} style={page === 29 ? { paddingBlock: `${.65 + index * .3}cqw` } : undefined}>{label}</div>)}
  </div>;
}

export function DesignSystemLessonSlide({ slide, number }: { slide: DesignSystemSlide; number: number }) {
  const cover = slide.sourcePage === 1;
  const dense = slide.body.length > 6 || slide.body.join("").length > 320;
  return <div className={base.container}>
    <article className={`${base.slide} ${styles.slide} ${cover ? `${base.cover} ${styles.cover}` : ""} ${dense ? styles.dense : ""}`} data-figma3-design-system-slide={slide.id}>
      <header className={base.header}>
        <p className={base.eyebrow}>{cover ? slide.eyebrow : `FIGMA 3 · SESSION 05　 /　 ${slide.eyebrow}`}</p>
        <h2>{slide.title}</h2>
      </header>
      {cover ? <div className={`${base.coverBody} ${styles.coverBody}`}>
        <p>{slide.body[0]}</p><span>{slide.body[1]}</span><MaterialLinks />
      </div> : <div className={`${styles.content} ${slide.layout === "form" ? styles.withForm : ""}`}>
        {slide.layout === "form" && <SignUpExample labels={slide.formLabels!} />}
        <div className={styles.lesson}>
          {slide.image && <img className={styles.figure} src={slide.image} alt="Atomic Design의 Atoms, Molecules, Organisms, Templates, Pages 관계" />}
          {slide.layout === "flow" && <div className={styles.flow}>{Array.from({ length: 4 }, (_, i) => <section key={i}><small>{slide.flow![i * 3]}</small><strong>{slide.flow![i * 3 + 1]}</strong><span>{slide.flow![i * 3 + 2]}</span></section>)}</div>}
          {slide.layout === "palette" && <div className={styles.palette}>{slide.body.flatMap(line => line.split(" · ")).map(line => <div key={line}><i style={{ backgroundColor: line.match(/#[\da-f]{6}/i)?.[0] }} /><span>{line}</span></div>)}</div>}
          {slide.tree && <pre className={styles.tree}>{slide.tree}</pre>}
          <ComponentExample page={slide.sourcePage} />
          {slide.layout === "cards" ? <Cards lines={slide.body} size={slide.groupSize ?? 2} />
            : slide.layout !== "palette" && <ol className={`${base.points} ${styles.points} ${slide.image || slide.tree ? styles.compact : ""}`}>
              {slide.body.map((line, index) => <li key={index}><span className={base.marker}>{String(index + 1).padStart(2, "0")}</span><p>{line}</p></li>)}
            </ol>}
          {slide.note && <p className={styles.note}>{slide.note}</p>}
          {slide.sourcePage === 7 && <MaterialLinks />}
        </div>
      </div>}
      <footer className={`${base.footer} ${styles.footer}`}><span>FIGMA 3 · DESIGN SYSTEM / AI</span><span>{String(number).padStart(2, "0")} / {designSystemSlides.length}</span></footer>
    </article>
  </div>;
}
