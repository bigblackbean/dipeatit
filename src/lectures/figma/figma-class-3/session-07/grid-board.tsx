import { getGridMetrics, gridPresets } from "./slides";

export function GridBoard({ preset, cards = false }: { preset: typeof gridPresets[number]; cards?: boolean }) {
  const { contentWidth, outerMargin, columnWidth, cardWidth } = getGridMetrics(preset);
  const height = preset.width * .5;
  const paddingY = preset.width * .05;
  return <svg viewBox={`0 0 ${preset.width} ${height}`} role="img" aria-label={`${preset.width}px 화면, ${preset.columns} Columns, Gutter ${preset.gutter}px, 콘텐츠 ${contentWidth}px, 실제 좌우 여백 ${outerMargin}px${cards ? `, 카드 ${preset.cards}열` : ""}`}>
    <rect width={preset.width} height={height} rx={preset.width * .015} fill="#e9edf4" />
    <rect x={outerMargin} y={paddingY} width={contentWidth} height={height - paddingY * 2} fill="#fff" />
    {Array.from({ length: preset.columns }, (_, i) => <rect key={i} x={outerMargin + i * (columnWidth + preset.gutter)} y={paddingY} width={columnWidth} height={height - paddingY * 2} fill="#f3bacb" fillOpacity=".5" />)}
    {cards && Array.from({ length: preset.cards * 2 }, (_, i) => {
      const x = outerMargin + (i % preset.cards) * (cardWidth + preset.gutter);
      const cardHeight = (height - paddingY * 3) / 2;
      const y = paddingY + Math.floor(i / preset.cards) * (cardHeight + paddingY);
      return <g key={i}><rect x={x} y={y} width={cardWidth} height={cardHeight} rx={preset.width * .008} fill="#1954cb" fillOpacity=".88" /><text x={x + cardWidth / 2} y={y + cardHeight / 2} textAnchor="middle" dominantBaseline="central" fill="white" fontSize={preset.width * .027}>{String(i + 1).padStart(2, "0")}</text></g>;
    })}
  </svg>;
}
