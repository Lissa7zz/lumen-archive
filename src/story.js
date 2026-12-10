import "./styles.css";
import "./reader.css";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Github,
  createIcons
} from "lucide";
import { getLegendCategory } from "./data/legend-taxonomy.js";

const app = document.querySelector("#story-app");

app.innerHTML = `
  <div class="reader-shell" id="story-top">
    <header class="reader-header">
      <a class="brand" href="./" aria-label="光迹美术馆首页">
        <span class="brand__mark">L/A</span>
        <span class="brand__text">
          <strong>光迹美术馆</strong>
          <small>Lumen Archive</small>
        </span>
      </a>
      <nav class="reader-header__nav" aria-label="主导航">
        <a href="./">本期策展</a>
        <a href="archive.html">完整典藏</a>
        <a href="timeline.html">时间轴</a>
        <a href="legends.html">异闻地图</a>
      </nav>
      <a
        class="icon-button reader-github"
        href="https://github.com/Lissa7zz/lumen-archive"
        target="_blank"
        rel="noreferrer"
        aria-label="在 GitHub 查看源码"
        title="GitHub 源码"
      >
        <i data-lucide="github" aria-hidden="true"></i>
      </a>
    </header>

    <main>
      <section class="reader-masthead">
        <div class="reader-masthead__copy">
          <p class="eyebrow">Complete Texts / 世界异闻全文库</p>
          <h1>进入故事<br />更深处</h1>
          <p>
            地图给出方位，索引保存线索，完整重述则把散落的文献、口传与地方记忆重新展开。
          </p>
        </div>
        <div class="reader-masthead__count">
          <strong data-reader-total>--</strong>
          <span>完整故事</span>
        </div>
      </section>

      <div class="reader-layout">
        <aside class="reader-index" aria-labelledby="reader-index-title">
          <div class="reader-index__heading">
            <span>Archive</span>
            <h2 id="reader-index-title">故事全文</h2>
          </div>
          <nav class="reader-index__list" data-reader-list aria-label="故事全文目录"></nav>
          <a class="reader-index__back" href="legends.html">
            <i data-lucide="arrow-left" aria-hidden="true"></i>
            返回异闻地图
          </a>
        </aside>

        <article class="reader-article" data-reader-article aria-live="polite">
          <div class="reader-loading">
            <i data-lucide="book-open" aria-hidden="true"></i>
            <h2>正在取出故事卷宗</h2>
          </div>
        </article>
      </div>
    </main>

    <footer class="reader-footer">
      <span>LUMEN ARCHIVE / COMPLETE STORIES</span>
      <a href="#story-top">返回顶部 <i data-lucide="arrow-right" aria-hidden="true"></i></a>
    </footer>
  </div>
`;

const iconSet = { ArrowLeft, ArrowRight, BookOpen, Github };

function refreshIcons() {
  createIcons({
    icons: iconSet,
    attrs: { "stroke-width": 1.5 }
  });
}

refreshIcons();

const readerList = document.querySelector("[data-reader-list]");
const readerArticle = document.querySelector("[data-reader-article]");
const readerTotal = document.querySelector("[data-reader-total]");

const state = {
  catalog: [],
  catalogById: new Map(),
  selectedId: null,
  detailCache: new Map(),
  loadToken: 0
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function fetchJson(url, attempt = 0) {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout?.(12000)
    });
    if (!response.ok) throw new Error(`${url} returned ${response.status}`);
    return response.json();
  } catch (error) {
    if (attempt >= 2) throw error;
    await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
    return fetchJson(url, attempt + 1);
  }
}

function selectedIdFromUrl() {
  return new URLSearchParams(window.location.search).get("id");
}

function renderIndex() {
  readerList.innerHTML = state.catalog
    .map(
      (legend) => `
        <a
          class="reader-index__item${legend.id === state.selectedId ? " is-active" : ""}"
          href="story.html?id=${encodeURIComponent(legend.id)}"
          data-reader-select="${legend.id}"
        >
          <span>${legend.number}</span>
          <div>
            <strong>${escapeHtml(legend.title)}</strong>
            <small>${escapeHtml(legend.country)} · ${escapeHtml(legend.location)}</small>
          </div>
          <i data-lucide="arrow-right" aria-hidden="true"></i>
        </a>
      `
    )
    .join("");
  refreshIcons();
}

function renderLoading(legend) {
  readerArticle.innerHTML = `
    <header class="reader-article__header">
      <p class="reader-article__kicker">${escapeHtml(legend.number)} / ${escapeHtml(legend.country)}</p>
      <h1>${escapeHtml(legend.title)}</h1>
      <p class="reader-article__alt">${escapeHtml(legend.titleAlt)}</p>
    </header>
    <div class="reader-loading">
      <i data-lucide="book-open" aria-hidden="true"></i>
      <p>正在载入完整故事</p>
    </div>
  `;
  refreshIcons();
}

function renderError(legend) {
  readerArticle.innerHTML = `
    <header class="reader-article__header">
      <p class="reader-article__kicker">${escapeHtml(legend.number)} / ${escapeHtml(legend.country)}</p>
      <h1>${escapeHtml(legend.title)}</h1>
    </header>
    <div class="reader-loading reader-loading--error">
      <p>完整故事读取失败，请检查网络后重新载入。</p>
      <button type="button" data-reader-retry>重新载入</button>
    </div>
  `;
}

function renderStory(legend, detail) {
  const category = getLegendCategory(legend.category);
  const index = state.catalog.findIndex((entry) => entry.id === legend.id);
  const previous =
    state.catalog[(index - 1 + state.catalog.length) % state.catalog.length];
  const next = state.catalog[(index + 1) % state.catalog.length];

  document.title = `${legend.title} | 世界异闻全文库`;
  readerArticle.innerHTML = `
    <header class="reader-article__header">
      <div class="reader-article__meta">
        <span style="--reader-accent:${category.color}">
          <i></i>${category.label}
        </span>
        <span>${escapeHtml(legend.number)}</span>
        <span>约 ${legend.readingMinutes} 分钟</span>
      </div>
      <h1>${escapeHtml(legend.title)}</h1>
      <p class="reader-article__alt">${escapeHtml(legend.titleAlt)}</p>
      <p class="reader-article__lead">${escapeHtml(legend.lead)}</p>
      <dl class="reader-article__facts">
        <div><dt>国家 / 地区</dt><dd>${escapeHtml(legend.country)}</dd></div>
        <div><dt>地点</dt><dd>${escapeHtml(legend.location)}</dd></div>
        <div><dt>母题</dt><dd>${escapeHtml(legend.motif)}</dd></div>
        <div><dt>跨度</dt><dd>${escapeHtml(legend.span)}</dd></div>
      </dl>
    </header>

    <div class="reader-article__body">${detail.fullHtml}</div>

    <nav class="reader-article__pager" aria-label="上一篇和下一篇">
      <a href="story.html?id=${encodeURIComponent(previous.id)}" data-reader-select="${previous.id}">
        <i data-lucide="arrow-left" aria-hidden="true"></i>
        <span><small>上一则</small>${escapeHtml(previous.title)}</span>
      </a>
      <a href="story.html?id=${encodeURIComponent(next.id)}" data-reader-select="${next.id}">
        <span><small>下一则</small>${escapeHtml(next.title)}</span>
        <i data-lucide="arrow-right" aria-hidden="true"></i>
      </a>
    </nav>
  `;
  refreshIcons();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadStory(id, options = {}) {
  const legend = state.catalogById.get(id);
  if (!legend) return;

  state.selectedId = id;
  renderIndex();
  renderLoading(legend);

  const url = new URL(window.location.href);
  url.searchParams.set("id", id);
  window.history.replaceState(null, "", url);

  if (options.focus !== false) {
    document.querySelector(`[data-reader-select="${id}"]`)?.focus({
      preventScroll: true
    });
  }

  const token = ++state.loadToken;
  try {
    if (!state.detailCache.has(legend.chunk)) {
      state.detailCache.set(legend.chunk, await fetchJson(legend.chunk));
    }
    if (token !== state.loadToken) return;
    const detail = state.detailCache
      .get(legend.chunk)
      .find((entry) => entry.id === id);
    if (!detail) throw new Error(`Story detail not found: ${id}`);
    renderStory(legend, detail);
  } catch {
    if (token === state.loadToken) renderError(legend);
  }
}

async function initialize() {
  try {
    const [manifest, catalog] = await Promise.all([
      fetchJson("data/legends/manifest.json"),
      fetchJson("data/legends/catalog.json")
    ]);
    state.catalog = catalog;
    state.catalogById = new Map(catalog.map((legend) => [legend.id, legend]));
    readerTotal.textContent = manifest.total;
    const requested = selectedIdFromUrl();
    const initialId = state.catalogById.has(requested)
      ? requested
      : state.catalog[0].id;
    await loadStory(initialId, { focus: false });
  } catch {
    readerArticle.innerHTML = `
      <div class="reader-loading reader-loading--error">
        <h2>故事库载入失败</h2>
        <p>请检查网络连接后重新载入。</p>
        <button type="button" data-reader-retry>重新载入</button>
      </div>
    `;
  }
}

readerList.addEventListener("click", (event) => {
  const link = event.target.closest("[data-reader-select]");
  if (!link) return;
  event.preventDefault();
  loadStory(link.dataset.readerSelect);
});

readerArticle.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-reader-select]");
  if (link) {
    event.preventDefault();
    loadStory(link.dataset.readerSelect);
    return;
  }
  if (event.target.closest("[data-reader-retry]")) {
    loadStory(state.selectedId);
  }
});

document.addEventListener("keydown", (event) => {
  if (!state.selectedId || ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
    return;
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    const index = state.catalog.findIndex(
      (legend) => legend.id === state.selectedId
    );
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    const next = state.catalog[
      (index + direction + state.catalog.length) % state.catalog.length
    ];
    loadStory(next.id);
  }
});

initialize();
