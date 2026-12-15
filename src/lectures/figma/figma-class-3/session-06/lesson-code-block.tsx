"use client";

import { useRef, useState } from "react";
import styles from "./dev-mode-lesson-slide.module.css";

export function LessonCodeBlock({ code, language, downloadable = false }: {
  code: string;
  language: string;
  downloadable?: boolean;
}) {
  const [status, setStatus] = useState("");
  const codeRef = useRef<HTMLElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("복사 완료");
    } catch {
      const selection = window.getSelection();
      if (selection && codeRef.current) {
        const range = document.createRange();
        range.selectNodeContents(codeRef.current);
        selection.removeAllRanges();
        selection.addRange(range);
        setStatus("코드를 선택했습니다. Ctrl+C 또는 ⌘C로 복사하세요.");
      } else {
        setStatus("코드를 직접 선택해 복사하세요.");
      }
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([code], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "index.html";
    document.body.append(link);
    link.click();
    link.remove();
    // Revoke after the browser has started reading the download.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className={styles.codeBlock}>
    <div className={styles.codeToolbar}>
      <span>{language}{downloadable ? " · index.html" : ""}</span>
      <div>
        {downloadable && <button type="button" onClick={download}>HTML 저장</button>}
        <button type="button" onClick={copy}>{status === "복사 완료" ? "복사 완료 ✓" : "전체 복사"}</button>
      </div>
    </div>
    <pre tabIndex={0} aria-label={`${language} 코드. 스크롤하여 전체 내용을 확인할 수 있습니다.`} onKeyDown={event => event.stopPropagation()}>
      <code ref={codeRef}>{code}</code>
    </pre>
    <span className={styles.copyStatus} role="status">{status}</span>
  </div>;
}
