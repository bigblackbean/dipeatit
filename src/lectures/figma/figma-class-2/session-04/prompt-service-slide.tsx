"use client";

import { useState } from "react";
import { promptServiceSlides, type LessonSlide } from "./slides";
import styles from "./prompt-service-slide.module.css";

function Prompt({ value }: { value: string }) {
  const [status, setStatus] = useState("");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("복사됨");
    } catch {
      setStatus("문구를 선택해 복사해 주세요.");
    }
  }

  return <div className={styles.prompt}>
    <div className={styles.promptHeader}>
      <strong>실습 프롬프트</strong>
      <button type="button" onClick={copyPrompt}>복사</button>
      <span role="status">{status}</span>
    </div>
    <blockquote>{value}</blockquote>
  </div>;
}

export function PromptServiceSlide({ slide, page }: { slide: LessonSlide; page: number }) {
  return <div className={styles.container}>
    <article className={`${styles.slide} ${page === 1 ? styles.cover : ""}`} aria-label={slide.title}>
      <header className={styles.header}>
        <p>{slide.unit}</p>
        <h2>{slide.title}</h2>
        <div className={styles.summary}>{slide.summary}</div>
      </header>
      <div className={styles.content}>
        <div className={slide.items && slide.prompt ? styles.split : undefined}>
          {slide.notes && <ul className={styles.notes}>
            {slide.notes.map(note => <li key={note}>{note}</li>)}
          </ul>}
          {slide.items && <dl className={styles.items}>
            {slide.items.map(({ label, text }) => <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>)}
          </dl>}
          {slide.table && <table className={styles.table} aria-label={slide.title}>
            <thead><tr>{slide.table.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
            <tbody>{slide.table.rows.map(([label, ...cells]) => <tr key={label}>
              <th scope="row">{label}</th>
              {cells.map((cell, index) => <td key={index}>{cell}</td>)}
            </tr>)}</tbody>
          </table>}
          {slide.prompt && <div>
            <Prompt value={slide.prompt} />
            {slide.example && <p className={styles.example}>{slide.example}</p>}
          </div>}
        </div>
        {slide.takeaway && <p className={styles.example}>{slide.takeaway}</p>}
      </div>
      <footer className={styles.footer}>
        <span>피그마 2기 · 4회차</span>
        <span>{String(page).padStart(2, "0")} / {promptServiceSlides.length}</span>
      </footer>
    </article>
  </div>;
}
