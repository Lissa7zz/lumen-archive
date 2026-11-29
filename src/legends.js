import "maplibre-gl/dist/maplibre-gl.css";
import maplibreWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import "./styles.css";
import "./legends.css";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  Minus,
  Plus,
  RotateCcw,
  Search,
  X,
  createIcons
} from "lucide";
import {
  getLegendCategory,
  legendAreas,
  legendCategories
} from "./data/legend-taxonomy.js";

const app = document.querySelector("#legends-app");
const mapStyleUrl =
  import.meta.env.VITE_MAP_STYLE_URL?.trim() ||
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";
const fallbackMapStyleUrl =
  import.meta.env.VITE_MAP_STYLE_FALLBACK_URL?.trim() ||
  "https://tiles.openfreemap.org/styles/positron";

app.innerHTML = `
  <div class="atlas-shell">
    <header class="atlas-header">
      <a class="brand" href="./" aria-label="光迹美术馆首页">
        <span class="brand__mark">L/A</span>
        <span class="brand__text">
          <strong>光迹美术馆</strong>
          <small>Lumen Archive</small>
        </span>
      </a>
      <nav class="atlas-header__nav" aria-label="主导航">
        <a href="./">本期策展</a>
        <a href="archive.html">完整典藏</a>
        <a href="timeline.html">时间轴</a>
        <a href="legends.html" aria-current="page">异闻地图</a>
      </nav>
      <a
        class="icon-button atlas-github"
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
      <section class="atlas-hero">
        <div class="atlas-heading">
          <div>
            <p class="eyebrow">Story Atlas / 世界异闻</p>
            <h1>故事散落全球<br />也各有来处</h1>
          </div>
          <div class="atlas-heading__aside">
            <p>
              从日本列岛、中国江南到北美边境与非洲大陆，
              在世界地图上寻找神话、怪谈与都市传说的发生地。
            </p>
            <dl>
              <div><dt>国家 / 地区</dt><dd data-stat-countries>--</dd></div>
              <div><dt>故事</dt><dd><span data-stat-total>--</span> 则</dd></div>
              <div><dt>类型</dt><dd><span data-stat-categories>--</span> 类</dd></div>
            </dl>
          </div>
        </div>

        <div class="atlas-map-shell" data-atlas-shell>
          <div
            id="legend-map"
            class="legend-map"
            data-legend-map
            aria-label="世界传说交互地图"
          ></div>

          <div class="atlas-map-meta">
            <span>MapLibre · OSM Derived</span>
            <span data-map-provider>CARTO Dark Matter</span>
          </div>

          <div class="atlas-coordinate" aria-hidden="true">
            <span data-atlas-longitude>20.0° E</span>
            <span data-atlas-latitude>18.0° N</span>
          </div>

          <div class="atlas-key" aria-label="故事类型图例">
            ${legendCategories
              .map(
                (category) => `
                  <span><i style="--legend-color:${category.color}"></i>${category.label}</span>
                `
              )
              .join("")}
          </div>

          <nav class="atlas-areas" aria-label="快速前往故事区域">
            <button class="is-active" type="button" data-map-area="world" aria-pressed="true">
              全球
            </button>
            ${legendAreas
              .map(
                (area) => `
                  <button type="button" data-map-area="${area.id}" aria-pressed="false">
                    ${area.label}
                  </button>
                `
              )
              .join("")}
          </nav>

          <div class="atlas-zoom" role="group" aria-label="地图缩放">
            <button type="button" data-atlas-zoom-in aria-label="放大" title="放大">
              <i data-lucide="plus" aria-hidden="true"></i>
            </button>
            <span data-atlas-zoom-readout aria-live="polite">100%</span>
            <button type="button" data-atlas-zoom-out aria-label="缩小" title="缩小">
              <i data-lucide="minus" aria-hidden="true"></i>
            </button>
            <button type="button" data-atlas-reset aria-label="返回世界视图" title="世界视图">
              <i data-lucide="rotate-ccw" aria-hidden="true"></i>
            </button>
          </div>

          <div class="atlas-loader" data-map-loader role="status">
            <span aria-hidden="true"></span>
            <p data-map-loader-text>正在载入故事目录</p>
            <button type="button" data-map-retry hidden>重新载入</button>
          </div>
        </div>

        <p class="atlas-attribution">
          底图数据
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors
          </a>
          · 样式
          <a href="https://carto.com/attributions" target="_blank" rel="noreferrer">CARTO</a>
        </p>
      </section>

      <section class="legend-index" id="legend-index" aria-labelledby="legend-index-title">
        <div class="legend-index__heading">
          <div>
            <p class="eyebrow">Index / 故事索引</p>
            <h2 id="legend-index-title">世界异闻索引</h2>
          </div>
          <p>
            搜索标题、地点、国家和故事正文，也可以组合故事类型、地域与国家筛选。
            完整正文按数据块载入，不再随地图一起下载。
          </p>
        </div>

        <div class="legend-discovery">
          <label class="legend-search">
            <span class="sr-only">搜索传说故事</span>
            <i data-lucide="search" aria-hidden="true"></i>
            <input
              type="search"
              placeholder="搜索故事、地点或关键词"
              autocomplete="off"
              data-legend-search
            />
            <kbd>/</kbd>
          </label>
          <label class="legend-select">
            <span>地域</span>
            <select data-legend-area-filter aria-label="按地域筛选">
              <option value="all">全部地域</option>
            </select>
          </label>
          <label class="legend-select">
            <span>国家</span>
            <select data-legend-country-filter aria-label="按国家筛选">
              <option value="all">全部国家 / 地区</option>
            </select>
          </label>
          <button class="legend-clear-filters" type="button" data-clear-legend-filters hidden>
            清除筛选
          </button>
          <p class="legend-results" data-legend-results aria-live="polite">正在载入故事目录</p>
        </div>

        <div class="legend-filters" data-legend-filter-list role="group" aria-label="按故事类型筛选"></div>
        <div class="legend-list" data-legend-list>
          <div class="legend-loading">
            <span></span>
            <p>正在整理故事索引</p>
          </div>
        </div>
      </section>

      <section class="atlas-note" aria-labelledby="atlas-note-title">
        <p class="eyebrow">About the Atlas / 关于地图</p>
        <h2 id="atlas-note-title">让传说回到它的地理脉络</h2>
        <div class="atlas-note__copy">
          <p>
            地图坐标指向故事在地方记忆中的代表区域，而不是唯一、确凿的“发生地”。
            同一个母题常常跨越国界、语言与时代，在同一片水域或山谷里留下不同版本。
          </p>
          <p>
            这一版使用 MapLibre GL JS、GeoJSON 聚合图层和托管的 OpenStreetMap
            派生矢量底图。搜索索引与故事正文分开加载，故事增加时不需要把所有长文本塞进地图代码。
          </p>
        </div>
      </section>
    </main>

    <footer class="atlas-footer">
      <div>
        <span>LUMEN ARCHIVE / STORY ATLAS</span>
        <p>地图不是答案，是进入故事的入口。</p>
      </div>
      <div class="atlas-footer__links">
        <a href="archive.html">完整图录 <i data-lucide="arrow-right" aria-hidden="true"></i></a>
        <a href="timeline.html">时间轴 <i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </div>
    </footer>
  </div>

  <aside
    class="legend-panel"
    data-legend-panel
    role="dialog"
    aria-modal="false"
    aria-labelledby="legend-panel-title"
    aria-hidden="true"
  >
    <header class="legend-panel__header">
      <span data-legend-panel-index></span>
      <button type="button" class="icon-button" data-legend-panel-close aria-label="关闭故事">
        <i data-lucide="x" aria-hidden="true"></i>
      </button>
    </header>
    <div class="legend-panel__content" data-legend-panel-content></div>
    <footer class="legend-panel__nav">
      <button type="button" data-legend-prev>
        <i data-lucide="arrow-left" aria-hidden="true"></i>
        上一则
      </button>
      <button type="button" data-legend-next>
        下一则
        <i data-lucide="arrow-right" aria-hidden="true"></i>
      </button>
    </footer>
  </aside>
`;

const iconSet = {
  ArrowLeft,
  ArrowRight,
  Github,
  Minus,
  Plus,
  RotateCcw,
  Search,
  X
};

function refreshIcons() {
  createIcons({
    icons: iconSet,
    attrs: { "stroke-width": 1.5 }
  });
}

refreshIcons();

const shell = document.querySelector("[data-atlas-shell]");
const mapContainer = document.querySelector("[data-legend-map]");
const mapLoader = document.querySelector("[data-map-loader]");
const mapLoaderText = document.querySelector("[data-map-loader-text]");
const mapRetry = document.querySelector("[data-map-retry]");
const mapProvider = document.querySelector("[data-map-provider]");
const longitudeReadout = document.querySelector("[data-atlas-longitude]");
const latitudeReadout = document.querySelector("[data-atlas-latitude]");
const zoomReadout = document.querySelector("[data-atlas-zoom-readout]");
const legendList = document.querySelector("[data-legend-list]");
const filterList = document.querySelector("[data-legend-filter-list]");
const searchInput = document.querySelector("[data-legend-search]");
const areaFilter = document.querySelector("[data-legend-area-filter]");
const countryFilter = document.querySelector("[data-legend-country-filter]");
const clearFilters = document.querySelector("[data-clear-legend-filters]");
const resultSummary = document.querySelector("[data-legend-results]");
const panel = document.querySelector("[data-legend-panel]");
const panelContent = document.querySelector("[data-legend-panel-content]");
const panelIndex = document.querySelector("[data-legend-panel-index]");

const state = {
  manifest: null,
  catalog: [],
  catalogById: new Map(),
  filteredCatalog: [],
  filter: "all",
  area: "all",
  country: "all",
  query: "",
  selectedId: null,
  lastFocusedElement: null,
  searchIndex: null,
  searchIndexPromise: null,
  filterToken: 0,
  searchTimer: 0,
  detailCache: new Map(),
  chunkPromises: new Map(),
  mapLoaded: false,
  mapLoadTimer: 0,
  mapErrors: 0
};

let map = null;
let maplibregl = null;
let hoverPopup = null;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function normalizeSearchText(value) {
  return String(value)
    .normalize("NFKC")
    .toLocaleLowerCase("zh-CN")
    .replace(/[\s·,，。.!！?？:：;；'"“”‘’()（）[\]【】/\\-]+/g, " ")
    .trim();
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

async function fetchMapStyle(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout?.(6000)
  });
  if (!response.ok) throw new Error(`Map style returned ${response.status}`);
  return response.json();
}

function formatCoordinate(value, positive, negative) {
  return `${Math.abs(value).toFixed(1)}° ${value >= 0 ? positive : negative}`;
}

function getArea(areaId) {
  return legendAreas.find((area) => area.id === areaId);
}

function updateCoordinateReadout() {
  if (!map) return;
  const selected = state.catalogById.get(state.selectedId);
  const center = map.getCenter();
  const longitude = selected?.longitude ?? center.lng;
  const latitude = selected?.latitude ?? center.lat;
  longitudeReadout.textContent = formatCoordinate(longitude, "E", "W");
  latitudeReadout.textContent = formatCoordinate(latitude, "N", "S");
}

function updateZoomReadout() {
  if (!map) return;
  zoomReadout.textContent = `${Math.round(map.getZoom() * 100)}%`;
  shell.classList.toggle("is-zoomed", map.getZoom() >= 3.2);
}

function writeUrlState() {
  const url = new URL(window.location.href);
  if (state.query) url.searchParams.set("q", state.query);
  else url.searchParams.delete("q");
  if (state.filter !== "all") url.searchParams.set("type", state.filter);
  else url.searchParams.delete("type");
  if (state.area !== "all") url.searchParams.set("area", state.area);
  else url.searchParams.delete("area");
  if (state.country !== "all") url.searchParams.set("country", state.country);
  else url.searchParams.delete("country");
  window.history.replaceState(null, "", url);
}

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("type");
  const area = params.get("area");
  const country = params.get("country");
  state.query = params.get("q")?.slice(0, 120) ?? "";
  state.filter = legendCategories.some((entry) => entry.id === category)
    ? category
    : "all";
  state.area = legendAreas.some((entry) => entry.id === area) ? area : "all";
  state.country = state.manifest.countries.some((entry) => entry.id === country)
    ? country
    : "all";
  searchInput.value = state.query;
}

function renderCategoryFilters() {
  filterList.innerHTML = `
    <button class="${state.filter === "all" ? "is-active" : ""}" type="button" data-legend-filter="all" aria-pressed="${state.filter === "all"}">
      全部 <span>${state.manifest.total}</span>
    </button>
    ${state.manifest.categories
      .map(
        (category) => `
          <button class="${state.filter === category.id ? "is-active" : ""}" type="button" data-legend-filter="${category.id}" aria-pressed="${state.filter === category.id}">
            ${category.label}
            <span>${category.count}</span>
          </button>
        `
      )
      .join("")}
  `;
}

function populateAreaFilter() {
  areaFilter.innerHTML = `
    <option value="all">全部地域</option>
    ${state.manifest.areas
      .map(
        (area) => `
          <option value="${area.id}"${state.area === area.id ? " selected" : ""}>
            ${area.label} · ${area.count}
          </option>
        `
      )
      .join("")}
  `;
}

function populateCountryFilter() {
  const availableCountries = state.manifest.countries.filter(
    (country) => state.area === "all" || country.areaIds.includes(state.area)
  );
  if (
    state.country !== "all" &&
    !availableCountries.some((country) => country.id === state.country)
  ) {
    state.country = "all";
  }
  countryFilter.innerHTML = `
    <option value="all">全部国家 / 地区</option>
    ${availableCountries
      .map(
        (country) => `
          <option value="${escapeHtml(country.id)}"${state.country === country.id ? " selected" : ""}>
            ${escapeHtml(country.label)} · ${country.count}
          </option>
        `
      )
      .join("")}
  `;
}

function populateMetadata() {
  document.querySelector("[data-stat-countries]").textContent =
    String(state.manifest.countryCount).padStart(2, "0");
  document.querySelector("[data-stat-total]").textContent = state.manifest.total;
  document.querySelector("[data-stat-categories]").textContent =
    String(state.manifest.categories.length).padStart(2, "0");
  renderCategoryFilters();
  populateAreaFilter();
  populateCountryFilter();
}

function loadSearchIndex() {
  state.searchIndexPromise ??= fetchJson("data/legends/search-index.json")
    .then((index) => {
      state.searchIndex = index.map((entry) => ({
        ...entry,
        titleKey: normalizeSearchText(entry.title),
        titleAltKey: normalizeSearchText(entry.titleAlt),
        countryKey: normalizeSearchText(entry.country),
        locationKey: normalizeSearchText(entry.location),
        regionKey: normalizeSearchText(entry.region),
        leadKey: normalizeSearchText(entry.lead),
        textKey: normalizeSearchText(entry.text)
      }));
      return state.searchIndex;
    })
    .catch(() => {
      state.searchIndex = [];
      return state.searchIndex;
    });
  return state.searchIndexPromise;
}

function searchScore(entry, tokens) {
  let score = 0;
  for (const token of tokens) {
    if (!entry.textKey.includes(token)) return 0;
    if (entry.titleKey === token) score += 40;
    else if (entry.titleKey.startsWith(token)) score += 24;
    else if (entry.titleKey.includes(token)) score += 16;
    if (entry.titleAltKey.includes(token)) score += 9;
    if (entry.countryKey.includes(token)) score += 8;
    if (entry.locationKey.includes(token)) score += 7;
    if (entry.regionKey.includes(token)) score += 5;
    if (entry.leadKey.includes(token)) score += 4;
    score += 1;
  }
  return score;
}

async function getFilteredCatalog() {
  const base = state.catalog.filter((legend) => {
    return (
      (state.filter === "all" || legend.category === state.filter) &&
      (state.area === "all" || legend.area === state.area) &&
      (state.country === "all" || legend.country === state.country)
    );
  });
  const normalizedQuery = normalizeSearchText(state.query);
  if (!normalizedQuery) return base;

  const index = await loadSearchIndex();
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const scores = new Map(
    index
      .map((entry) => [entry.id, searchScore(entry, tokens)])
      .filter(([, score]) => score > 0)
  );
  const baseIds = new Set(base.map((legend) => legend.id));
  return base
    .filter((legend) => scores.has(legend.id) && baseIds.has(legend.id))
    .sort(
      (first, second) =>
        scores.get(second.id) - scores.get(first.id) ||
        first.number.localeCompare(second.number, "zh-CN")
    );
}

async function applyFilters() {
  const token = ++state.filterToken;
  resultSummary.textContent = "正在筛选故事";
  const filtered = await getFilteredCatalog();
  if (token !== state.filterToken) return;

  state.filteredCatalog = filtered;
  renderLegendList();
  updateMapData();
  updateFilterControls();
  writeUrlState();
}

function renderLegendList() {
  document.querySelectorAll("[data-legend-filter]").forEach((button) => {
    const active = button.dataset.legendFilter === state.filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  areaFilter.value = state.area;
  countryFilter.value = state.country;

  resultSummary.textContent = state.query
    ? `找到 ${state.filteredCatalog.length} 则与“${state.query}”相关的故事`
    : `显示 ${state.filteredCatalog.length} / ${state.manifest.total} 则故事`;

  if (state.filteredCatalog.length === 0) {
    legendList.innerHTML = `
      <div class="legend-empty">
        <i data-lucide="search" aria-hidden="true"></i>
        <h3>没有找到匹配的故事</h3>
        <p>可以尝试更短的关键词，或清除部分组合筛选。</p>
        <button type="button" data-empty-clear>清除所有筛选</button>
      </div>
    `;
    refreshIcons();
    return;
  }

  legendList.innerHTML = state.filteredCatalog
    .map((legend) => {
      const category = getLegendCategory(legend.category);
      const selected = legend.id === state.selectedId;
      return `
        <button
          class="legend-row${selected ? " is-selected" : ""}"
          type="button"
          data-legend-open="${legend.id}"
          aria-pressed="${selected}"
        >
          <span class="legend-row__number">${legend.number}</span>
          <span class="legend-row__title">
            <strong>${escapeHtml(legend.title)}</strong>
            <small>${escapeHtml(legend.titleAlt)}</small>
          </span>
          <span class="legend-row__type" style="--legend-color:${category.color}">
            <i></i>${category.label}
          </span>
          <span class="legend-row__place">${escapeHtml(legend.country)} · ${escapeHtml(legend.location)}</span>
          <span class="legend-row__period">${escapeHtml(legend.period)}</span>
          <i class="legend-row__arrow" data-lucide="arrow-right" aria-hidden="true"></i>
        </button>
      `;
    })
    .join("");
  refreshIcons();
}

function updateFilterControls() {
  const hasFilters =
    Boolean(state.query) ||
    state.filter !== "all" ||
    state.area !== "all" ||
    state.country !== "all";
  clearFilters.hidden = !hasFilters;
}

function clearAllFilters() {
  state.query = "";
  state.filter = "all";
  state.area = "all";
  state.country = "all";
  searchInput.value = "";
  populateCountryFilter();
  applyFilters();
}

function renderPanelLoading(legend) {
  const category = getLegendCategory(legend.category);
  panelIndex.textContent = `${legend.number} / ${String(state.manifest.total).padStart(2, "0")}`;
  panelContent.innerHTML = `
    <p class="legend-panel__type" style="--legend-color:${category.color}">
      <i></i>${category.label} · ${escapeHtml(legend.country)}
    </p>
    <h2 id="legend-panel-title">${escapeHtml(legend.title)}</h2>
    <p class="legend-panel__alt">${escapeHtml(legend.titleAlt)}</p>
    <div class="legend-panel__loading">
      <span></span>
      <p>正在载入故事正文</p>
    </div>
  `;
  panelContent.scrollTop = 0;
}

function renderPanel(legend) {
  const category = getLegendCategory(legend.category);
  const index = state.catalog.findIndex((entry) => entry.id === legend.id);
  panelIndex.textContent = `${legend.number} / ${String(state.manifest.total).padStart(2, "0")}`;
  panelContent.innerHTML = `
    <p class="legend-panel__type" style="--legend-color:${category.color}">
      <i></i>${category.label} · ${escapeHtml(legend.country)}
    </p>
    <h2 id="legend-panel-title">${escapeHtml(legend.title)}</h2>
    <p class="legend-panel__alt">${escapeHtml(legend.titleAlt)}</p>
    <p class="legend-panel__lead">${escapeHtml(legend.lead)}</p>
    <dl class="legend-panel__facts">
      <div><dt>国家 / 地区</dt><dd>${escapeHtml(legend.country)}</dd></div>
      <div><dt>地点</dt><dd>${escapeHtml(legend.location)}</dd></div>
      <div><dt>时期 / 载体</dt><dd>${escapeHtml(legend.period)}</dd></div>
      <div><dt>坐标</dt><dd>${Math.abs(legend.latitude).toFixed(2)}° ${legend.latitude >= 0 ? "N" : "S"} / ${Math.abs(legend.longitude).toFixed(2)}° ${legend.longitude >= 0 ? "E" : "W"}</dd></div>
    </dl>
    <div class="legend-panel__story">
      ${legend.story.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
    </div>
    <aside class="legend-panel__note">
      <span>流传注记</span>
      <p>${escapeHtml(legend.note)}</p>
    </aside>
    <p class="legend-panel__counter">${String(index + 1).padStart(2, "0")} / ${String(state.catalog.length).padStart(2, "0")}</p>
  `;
  panelContent.scrollTop = 0;
}

function renderPanelError(legend) {
  const category = getLegendCategory(legend.category);
  panelIndex.textContent = `${legend.number} / ${String(state.manifest.total).padStart(2, "0")}`;
  panelContent.innerHTML = `
    <p class="legend-panel__type" style="--legend-color:${category.color}">
      <i></i>${category.label} · ${escapeHtml(legend.country)}
    </p>
    <h2 id="legend-panel-title">${escapeHtml(legend.title)}</h2>
    <p class="legend-panel__alt">${escapeHtml(legend.titleAlt)}</p>
    <aside class="legend-panel__note">
      <span>正文暂未载入</span>
      <p>故事数据块读取失败，请检查网络后重新打开这条故事。</p>
    </aside>
  `;
}

function updateSelectedElements() {
  document.querySelectorAll("[data-legend-open]").forEach((row) => {
    const active = row.dataset.legendOpen === state.selectedId;
    row.classList.toggle("is-selected", active);
    row.setAttribute("aria-pressed", String(active));
  });

  if (map?.getLayer("legend-story-selected")) {
    map.setFilter("legend-story-selected", [
      "==",
      ["get", "id"],
      state.selectedId ?? ""
    ]);
  }
}

function openPanel(legend, focusPanel = false) {
  if (!state.selectedId) state.lastFocusedElement = document.activeElement;
  state.selectedId = legend.id;
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  shell.classList.add("has-selection");
  renderPanelLoading(legend);
  updateSelectedElements();
  updateCoordinateReadout();

  if (focusPanel) {
    requestAnimationFrame(() => {
      document.querySelector("[data-legend-panel-close]")?.focus({ preventScroll: true });
    });
  }
}

function closePanel(restoreFocus = true) {
  if (!state.selectedId && !panel.classList.contains("is-open")) return;
  const previousId = state.selectedId;
  state.selectedId = null;
  panel.classList.remove("is-open");
  panel.setAttribute("aria-hidden", "true");
  shell.classList.remove("has-selection");
  updateSelectedElements();
  updateCoordinateReadout();

  if (window.location.hash.length > 1) {
    const url = new URL(window.location.href);
    url.hash = "";
    window.history.replaceState(null, "", url);
  }

  if (restoreFocus && previousId) {
    document
      .querySelector(`[data-legend-open="${previousId}"]`)
      ?.focus({ preventScroll: true });
  }
}

async function loadLegendDetail(legend) {
  if (state.detailCache.has(legend.id)) return state.detailCache.get(legend.id);
  if (!state.chunkPromises.has(legend.chunk)) {
    state.chunkPromises.set(
      legend.chunk,
      fetchJson(legend.chunk).then((chunk) => {
        chunk.forEach((entry) => state.detailCache.set(entry.id, entry));
        return chunk;
      })
    );
  }
  await state.chunkPromises.get(legend.chunk);
  return state.detailCache.get(legend.id);
}

async function selectLegend(id, options = {}) {
  const legend = state.catalogById.get(id);
  if (!legend) return;
  openPanel(legend, options.focusPanel ?? false);
  const url = new URL(window.location.href);
  url.hash = legend.id;
  window.history.replaceState(null, "", url);

  if (map && options.focusMap !== false) {
    map.flyTo({
      center: [legend.longitude, legend.latitude],
      zoom: Math.max(map.getZoom(), 4.75),
      duration: 850,
      essential: true
    });
  }

  if (window.matchMedia("(max-width: 760px)").matches) {
    shell.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  try {
    const detail = await loadLegendDetail(legend);
    if (state.selectedId === id && detail) renderPanel(detail);
  } catch {
    if (state.selectedId === id) renderPanelError(legend);
  }
}

function movePanel(direction) {
  if (!state.selectedId) return;
  const collection = state.filteredCatalog.some(
    (legend) => legend.id === state.selectedId
  )
    ? state.filteredCatalog
    : state.catalog;
  const index = collection.findIndex((legend) => legend.id === state.selectedId);
  const next = collection[(index + direction + collection.length) % collection.length];
  selectLegend(next.id);
}

function buildGeoJson(records = state.filteredCatalog) {
  return {
    type: "FeatureCollection",
    features: records.map((legend) => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [legend.longitude, legend.latitude]
      },
      properties: {
        id: legend.id,
        number: legend.number,
        title: legend.title,
        category: legend.category,
        categoryLabel: getLegendCategory(legend.category).label,
        country: legend.country,
        location: legend.location
      }
    }))
  };
}

function updateMapData() {
  if (!map?.getSource("legend-stories")) return;
  map.getSource("legend-stories").setData(buildGeoJson());
  updateSelectedElements();
}

function markMapReady() {
  if (state.mapLoaded) return;
  state.mapLoaded = true;
  window.clearTimeout(state.mapLoadTimer);
  shell.classList.add("is-map-ready");
  mapLoader.classList.add("is-hidden");
}

function showMapError(message = "底图暂时无法载入，故事索引仍可正常浏览") {
  if (state.mapLoaded) return;
  window.clearTimeout(state.mapLoadTimer);
  shell.classList.add("has-map-error");
  mapLoader.classList.remove("is-hidden");
  mapLoaderText.textContent = message;
  mapRetry.hidden = false;
}

function describeProvider(url) {
  try {
    const host = new URL(url).hostname;
    if (host.includes("cartocdn.com")) return "CARTO Dark Matter";
    if (host.includes("openfreemap.org")) return "OpenFreeMap Positron";
    return host;
  } catch {
    return "OSM Vector";
  }
}

async function resolveMapStyle() {
  try {
    return {
      style: await fetchMapStyle(mapStyleUrl),
      url: mapStyleUrl,
      fallback: false
    };
  } catch {
    const style = await fetchMapStyle(fallbackMapStyleUrl);
    return {
      style,
      url: fallbackMapStyleUrl,
      fallback: true
    };
  }
}

function addMapLayers() {
  map.addSource("legend-stories", {
    type: "geojson",
    data: buildGeoJson(),
    cluster: true,
    clusterMaxZoom: 7,
    clusterRadius: 46
  });

  map.addLayer({
    id: "legend-clusters",
    type: "circle",
    source: "legend-stories",
    filter: ["has", "point_count"],
    paint: {
      "circle-color": "#d6b86e",
      "circle-opacity": 0.92,
      "circle-radius": [
        "step",
        ["get", "point_count"],
        18,
        10,
        23,
        50,
        29
      ],
      "circle-stroke-color": "#0b0e0d",
      "circle-stroke-width": 2
    }
  });

  map.addLayer({
    id: "legend-cluster-count",
    type: "symbol",
    source: "legend-stories",
    filter: ["has", "point_count"],
    layout: {
      "text-field": ["get", "point_count_abbreviated"],
      "text-font": ["Noto Sans Regular"],
      "text-size": 11
    },
    paint: {
      "text-color": "#11120f"
    }
  });

  map.addLayer({
    id: "legend-story-halo",
    type: "circle",
    source: "legend-stories",
    filter: ["!", ["has", "point_count"]],
    paint: {
      "circle-color": [
        "match",
        ["get", "category"],
        "myth",
        "#84a9a0",
        "folk",
        "#e35434",
        "urban",
        "#d6b86e",
        "#f5f2e9"
      ],
      "circle-opacity": 0.18,
      "circle-radius": 14
    }
  });

  map.addLayer({
    id: "legend-story-points",
    type: "circle",
    source: "legend-stories",
    filter: ["!", ["has", "point_count"]],
    paint: {
      "circle-color": [
        "match",
        ["get", "category"],
        "myth",
        "#84a9a0",
        "folk",
        "#e35434",
        "urban",
        "#d6b86e",
        "#f5f2e9"
      ],
      "circle-radius": 6,
      "circle-stroke-color": "#0b0e0d",
      "circle-stroke-width": 2
    }
  });

  map.addLayer({
    id: "legend-story-selected",
    type: "circle",
    source: "legend-stories",
    filter: ["==", ["get", "id"], state.selectedId ?? ""],
    paint: {
      "circle-color": "#f5f2e9",
      "circle-radius": 9,
      "circle-stroke-color": "#e35434",
      "circle-stroke-width": 2
    }
  });

  hoverPopup = new maplibregl.Popup({
    closeButton: false,
    closeOnClick: false,
    offset: 12,
    className: "legend-map-popup"
  });

  map.on("click", "legend-clusters", async (event) => {
    const feature = event.features[0];
    const expansionZoom = await map
      .getSource("legend-stories")
      .getClusterExpansionZoom(feature.properties.cluster_id);
    map.easeTo({
      center: feature.geometry.coordinates,
      zoom: expansionZoom,
      duration: 600
    });
  });

  map.on("click", "legend-story-points", (event) => {
    const id = event.features[0].properties.id;
    selectLegend(id);
  });

  map.on("click", "legend-story-selected", (event) => {
    const id = event.features[0].properties.id;
    selectLegend(id);
  });

  map.on("mouseenter", "legend-story-points", (event) => {
    map.getCanvas().style.cursor = "pointer";
    const feature = event.features[0];
    hoverPopup
      .setLngLat(feature.geometry.coordinates)
      .setHTML(`
        <small>${escapeHtml(feature.properties.number)} · ${escapeHtml(feature.properties.categoryLabel)}</small>
        <strong>${escapeHtml(feature.properties.title)}</strong>
        <span>${escapeHtml(feature.properties.country)} · ${escapeHtml(feature.properties.location)}</span>
      `)
      .addTo(map);
  });

  map.on("mouseleave", "legend-story-points", () => {
    map.getCanvas().style.cursor = "";
    hoverPopup.remove();
  });

  map.on("mouseenter", "legend-clusters", (event) => {
    map.getCanvas().style.cursor = "pointer";
    const feature = event.features[0];
    hoverPopup
      .setLngLat(feature.geometry.coordinates)
      .setHTML(`<strong>${feature.properties.point_count} 则故事</strong>`)
      .addTo(map);
  });

  map.on("mouseleave", "legend-clusters", () => {
    map.getCanvas().style.cursor = "";
    hoverPopup.remove();
  });
}

async function startMap() {
  try {
    mapLoaderText.textContent = "正在载入 OSM 矢量底图";
    const resolvedStyle = await resolveMapStyle();
    mapProvider.textContent = describeProvider(resolvedStyle.url);
    if (resolvedStyle.fallback) shell.classList.add("is-fallback-map");

    const module = await import("maplibre-gl");
    maplibregl = module.default || module;
    maplibregl.setWorkerUrl(maplibreWorkerUrl);
    map = new maplibregl.Map({
      container: mapContainer,
      style: resolvedStyle.style,
      center: [20, 18],
      zoom: 1.32,
      minZoom: 1,
      maxZoom: 12,
      maxPitch: 25,
      dragRotate: false,
      pitchWithRotate: false,
      attributionControl: false,
      fadeDuration: 250
    });

    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-right"
    );

    map.on("load", () => {
      addMapLayers();
      markMapReady();
      updateCoordinateReadout();
      updateZoomReadout();
    });

    map.on("move", () => {
      updateCoordinateReadout();
      updateZoomReadout();
    });

    map.on("zoomend", updateZoomReadout);
    map.on("error", () => {
      state.mapErrors += 1;
      if (!state.mapLoaded) {
        showMapError();
      } else if (state.mapErrors === 6) {
        mapProvider.textContent = "底图连接不稳定 · 索引可继续使用";
      }
    });

    state.mapLoadTimer = window.setTimeout(
      () => showMapError("底图响应超时，故事索引仍可正常浏览"),
      15000
    );
  } catch {
    showMapError("底图服务暂不可用，故事索引仍可正常浏览");
  }
}

function setArea(areaId) {
  document.querySelectorAll("[data-map-area]").forEach((button) => {
    const active = button.dataset.mapArea === areaId;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if (!map) return;
  if (areaId === "world") {
    map.flyTo({ center: [20, 18], zoom: 1.32, duration: 900, essential: true });
    return;
  }

  const area = getArea(areaId);
  if (!area) return;
  map.flyTo({
    center: area.center,
    zoom: area.zoom,
    duration: 950,
    essential: true
  });
}

async function initialize() {
  try {
    const [manifest, catalog] = await Promise.all([
      fetchJson("data/legends/manifest.json"),
      fetchJson("data/legends/catalog.json")
    ]);
    state.manifest = manifest;
    state.catalog = catalog;
    state.catalogById = new Map(catalog.map((legend) => [legend.id, legend]));
    populateMetadata();
    readUrlState();
    populateCountryFilter();
    await applyFilters();
    await startMap();

    const hashId = decodeURIComponent(window.location.hash.slice(1));
    if (state.catalogById.has(hashId)) {
      selectLegend(hashId, { focusMap: false });
    }
  } catch (error) {
    console.error("Legend atlas initialization failed", error);
    legendList.innerHTML = `
      <div class="legend-empty">
        <h3>故事目录载入失败</h3>
        <p>请检查网络连接后重新载入页面。</p>
        <button type="button" data-reload-story-atlas>重新载入</button>
      </div>
    `;
    mapLoaderText.textContent = "故事目录载入失败";
    mapRetry.hidden = false;
  }
}

filterList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-legend-filter]");
  if (!button) return;
  state.filter = button.dataset.legendFilter;
  applyFilters();
});

searchInput.addEventListener("input", () => {
  window.clearTimeout(state.searchTimer);
  state.searchTimer = window.setTimeout(() => {
    state.query = searchInput.value.trim();
    applyFilters();
  }, 180);
});

areaFilter.addEventListener("change", () => {
  state.area = areaFilter.value;
  state.country = "all";
  populateCountryFilter();
  applyFilters();
});

countryFilter.addEventListener("change", () => {
  state.country = countryFilter.value;
  applyFilters();
});

clearFilters.addEventListener("click", clearAllFilters);
document.querySelectorAll("[data-map-area]").forEach((button) => {
  button.addEventListener("click", () => setArea(button.dataset.mapArea));
});

document.querySelector("[data-atlas-zoom-in]").addEventListener("click", () => map?.zoomIn());
document.querySelector("[data-atlas-zoom-out]").addEventListener("click", () => map?.zoomOut());
document.querySelector("[data-atlas-reset]").addEventListener("click", () => setArea("world"));
mapRetry.addEventListener("click", () => window.location.reload());

legendList.addEventListener("click", (event) => {
  if (event.target.closest("[data-empty-clear]")) {
    clearAllFilters();
    return;
  }
  const row = event.target.closest("[data-legend-open]");
  if (!row) return;
  selectLegend(row.dataset.legendOpen);
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-reload-story-atlas]")) {
    window.location.reload();
  }
});

document.querySelector("[data-legend-panel-close]").addEventListener("click", () => closePanel());
document.querySelector("[data-legend-prev]").addEventListener("click", () => movePanel(-1));
document.querySelector("[data-legend-next]").addEventListener("click", () => movePanel(1));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.selectedId) {
    event.preventDefault();
    closePanel();
  } else if (
    event.key === "/" &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey &&
    !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)
  ) {
    event.preventDefault();
    searchInput.focus();
  }
});

window.addEventListener("resize", () => map?.resize());
initialize();
