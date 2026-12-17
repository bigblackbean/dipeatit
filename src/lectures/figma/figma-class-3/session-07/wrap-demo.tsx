"use client";

import { useState } from "react";
import { GridBoard } from "./grid-board";
import { getGridMetrics, gridPresets } from "./slides";
import styles from "./guideline-lesson-slide.module.css";

export function WrapDemo() {
  const [selected, setSelected] = useState(0);
  const preset = gridPresets[selected];
  const { contentWidth, outerMargin, cardWidth } = getGridMetrics(preset);
  return <div className={styles.demo}>
    <div className={styles.demoButtons} role="group" aria-label="실습 화면 너비 선택">
      {gridPresets.map((item, index) => <button key={item.width} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.width}px</button>)}
    </div>
    <div className={styles.demoCanvas}><GridBoard preset={preset} cards /></div>
    <p className={styles.demoCaption} aria-live="polite">{preset.columns} Columns · 카드 {preset.cards}열 · Content {contentWidth}px · 실제 Margin {outerMargin}px · 카드 폭 {Math.round(cardWidth * 10) / 10}px</p>
  </div>;
}
