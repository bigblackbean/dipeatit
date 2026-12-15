const image = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="720" height="405" viewBox="0 0 720 405"><rect width="720" height="405" fill="#e9effc"/><rect x="260" y="96" width="200" height="152" rx="24" fill="#1954cb"/><path d="M300 137h120M300 172h80M300 207h100" stroke="white" stroke-width="12" stroke-linecap="round"/><text x="360" y="315" text-anchor="middle" font-family="sans-serif" font-size="30" fill="#1954cb">강의 이미지</text></svg>')}`;

// A complete, standalone document: no framework, scripts, fonts, or external assets required.
export const thumbnailHtml = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Figma 강의 썸네일 카드</title>
  <style>
    :root {
      --color-background-page: #f7f8fa;
      --color-background-default: #ffffff;
      --color-text-primary: #172033;
      --color-text-secondary: #667085;
      --color-action-primary: #1954cb;
      --color-action-hover: #1243a6;
      --color-border-default: #dfe4ed;
      --spacing-200: 8px;
      --spacing-300: 12px;
      --spacing-500: 20px;
      --radius-md: 8px;
    }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      padding: 24px;
      background: var(--color-background-page);
      color: var(--color-text-primary);
      font-family: system-ui, -apple-system, "Noto Sans KR", sans-serif;
      line-height: 1.5;
    }

    main { width: min(100%, 1120px); margin-inline: auto; }
    h1 { margin: 0 0 24px; font-size: 24px; }
    .grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }

    .card {
      min-width: 0;
      overflow: hidden;
      background: var(--color-background-default);
      border: 1px solid var(--color-border-default);
      border-radius: var(--radius-md);
    }

    .card-image {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
    }

    .card-content {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-300);
      padding: var(--spacing-500);
    }

    .category {
      align-self: flex-start;
      color: var(--color-action-primary);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
    }

    .title {
      margin: 0;
      font-size: 32px;
      font-weight: 700;
      line-height: 40px;
      letter-spacing: 0;
      word-break: keep-all;
      overflow-wrap: anywhere;
    }

    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--spacing-200);
    }

    .meta { color: var(--color-text-secondary); font-size: 14px; }

    .arrow-link {
      display: inline-flex;
      flex: 0 0 auto;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: var(--radius-md);
      background: var(--color-action-primary);
      color: white;
      font-size: 24px;
      text-decoration: none;
    }

    .arrow-link:hover { background: var(--color-action-hover); }
    .arrow-link:focus-visible {
      outline: 3px solid var(--color-action-primary);
      outline-offset: 3px;
    }

    .lesson-detail {
      margin-top: 32px;
      padding: var(--spacing-500);
      border: 1px solid var(--color-border-default);
      border-radius: var(--radius-md);
      background: var(--color-background-default);
      scroll-margin-top: 24px;
    }

    .lesson-detail h2 { margin: 0 0 12px; }
    .lesson-detail p { margin: 0; }

    @media (min-width: 768px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (min-width: 1200px) {
      .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
  </style>
</head>
<body>
  <main>
    <h1>추천 강의</h1>
    <!-- .card를 복제하면 1열, 2열, 3열로 배치됩니다. 복제할 때 id는 고유하게 변경하세요. -->
    <div class="grid">
      <article class="card" aria-labelledby="course-title">
        <img class="card-image"
          src="${image}"
          alt="Figma 디자인 시스템 강의 이미지"
          width="720" height="405">
        <div class="card-content">
          <span class="category">FIGMA</span>
          <h2 class="title" id="course-title">Figma 디자인 시스템 완전 정복</h2>
          <div class="footer">
            <span class="meta">3시간 · 초급</span>
            <a class="arrow-link" href="#lesson-detail"
              aria-label="Figma 디자인 시스템 완전 정복 강의 자세히 보기">
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>
    </div>

    <section class="lesson-detail" id="lesson-detail" aria-labelledby="detail-title">
      <h2 id="detail-title">강의 소개</h2>
      <p>Figma의 레이어, Auto Layout, 디자인 토큰을 HTML과 CSS로 구현합니다.</p>
    </section>
  </main>
</body>
</html>`;
