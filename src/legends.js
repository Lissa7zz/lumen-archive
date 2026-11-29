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
  X,
  createIcons
} from "lucide";
import {
  getLegendCategory,
  legendAreas,
  legendCategories,
  legends
} from "./data/legends.js";

const app = document.querySelector("#legends-app");
const countryCount = new Set(legends.map((legend) => legend.country)).size;
const mapStyleUrl =
  import.meta.env.VITE_MAP_STYLE_URL?.trim() ||
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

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
              <div><dt>国家 / 地区</dt><dd>${String(countryCount).padStart(2, "0")}</dd></div>
              <div><dt>故事</dt><dd>${String(legends.length).padStart(2, "0")} 则</dd></div>
              <div><dt>类型</dt><dd>${String(legendCategories.length).padStart(2, "0")} 类</dd></div>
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
            <p data-map-loader-text>正在载入 OSM 矢量底图</p>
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
            <h2 id="legend-index-title">二十则世界异闻</h2>
          </div>
          <p>
            神话解释世界，怪谈保存恐惧，都市传说则把陌生感带进熟悉的街道。
            当前以东亚、北美和非洲的二十则故事测试跨地域浏览。
          </p>
        </div>

        <div class="legend-filters" role="group" aria-label="按故事类型筛选">
          <button class="is-active" type="button" data-legend-filter="all" aria-pressed="true">
            全部 <span>${legends.length}</span>
          </button>
          ${legendCategories
            .map(
              (category) => `
                <button type="button" data-legend-filter="${category.id}" aria-pressed="false">
                  ${category.label}
                  <span>${legends.filter((legend) => legend.category === category.id).length}</span>
                </button>
              `
            )
            .join("")}
        </div>

        <div class="legend-list" data-legend-list></div>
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
            这一版使用 MapLibre GL JS 与托管的 OpenStreetMap 派生矢量底图，
            保留故事索引和详情阅读。后续可继续增加欧洲、南亚、拉美与大洋洲，
            或迁移到自建 PMTiles 底图。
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
const longitudeReadout = document.querySelector("[data-atlas-longitude]");
const latitudeReadout = document.querySelector("[data-atlas-latitude]");
const zoomReadout = document.querySelector("[data-atlas-zoom-readout]");
const legendList = document.querySelector("[data-legend-list]");
const panel = document.querySelector("[data-legend-panel]");
const panelContent = document.querySelector("[data-legend-panel-content]");
const panelIndex = document.querySelector("[data-legend-panel-index]");

const state = {
  filter: "all",
  selectedId: null,
  lastFocusedElement: null,
  mapLoaded: false,
  loadTimer: 0
};

let map = null;
let maplibregl = null;
const markerObjects = new Map();

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatCoordinate(value, positive, negative) {
  return `${Math.abs(value).toFixed(1)}° ${value >= 0 ? positive : negative}`;
}

function updateCoordinateReadout() {
  if (!map) return;
  const selected = legends.find((legend) => legend.id === state.selectedId);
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

function renderLegendList() {
  const visibleLegends =
    state.filter === "all"
      ? legends
      : legends.filter((legend) => legend.category === state.filter);

  legendList.innerHTML = visibleLegends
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

  updateFilteredMarkers();
  refreshIcons();
}

function updateFilteredMarkers() {
  markerObjects.forEach(({ element, legend }) => {
    const dimmed = state.filter !== "all" && legend.category !== state.filter;
    element.classList.toggle("is-dimmed", dimmed);
  });
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll("[data-legend-filter]").forEach((button) => {
    const active = button.dataset.legendFilter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderLegendList();
}

function renderPanel(legend) {
  const category = getLegendCategory(legend.category);
  const index = legends.findIndex((entry) => entry.id === legend.id);
  panelIndex.textContent = `${legend.number} / ${String(legends.length).padStart(2, "0")}`;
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
    <p class="legend-panel__counter">${String(index + 1).padStart(2, "0")} / ${String(legends.length).padStart(2, "0")}</p>
  `;
  panelContent.scrollTop = 0;
}

function updateSelectedElements() {
  markerObjects.forEach(({ element, legend }) => {
    const active = legend.id === state.selectedId;
    element.classList.toggle("is-selected", active);
    element.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-legend-open]").forEach((row) => {
    const active = row.dataset.legendOpen === state.selectedId;
    row.classList.toggle("is-selected", active);
    row.setAttribute("aria-pressed", String(active));
  });
}

function openPanel(legend, focusPanel = false) {
  if (!state.selectedId) state.lastFocusedElement = document.activeElement;
  state.selectedId = legend.id;
  renderPanel(legend);
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  shell.classList.add("has-selection");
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
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }

  if (restoreFocus && previousId) {
    const target =
      document.querySelector(`[data-legend-marker="${previousId}"]`) ||
      document.querySelector(`[data-legend-open="${previousId}"]`);
    target?.focus({ preventScroll: true });
  }
}

function selectLegend(id, options = {}) {
  const legend = legends.find((entry) => entry.id === id);
  if (!legend) return;

  openPanel(legend, options.focusPanel ?? false);
  history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}#${legend.id}`
  );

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
}

function movePanel(direction) {
  if (!state.selectedId) return;
  const index = legends.findIndex((legend) => legend.id === state.selectedId);
  const next = legends[(index + direction + legends.length) % legends.length];
  selectLegend(next.id);
}

function createStoryMarker(legend) {
  const category = getLegendCategory(legend.category);
  const element = document.createElement("button");
  element.type = "button";
  element.className = "legend-pin";
  element.dataset.legendMarker = legend.id;
  element.dataset.category = legend.category;
  element.style.setProperty("--pin-color", category.color);
  element.setAttribute(
    "aria-label",
    `${legend.title}，${legend.country}，${legend.location}`
  );
  element.setAttribute("aria-pressed", "false");
  element.innerHTML = `
    <span class="legend-pin__pulse" aria-hidden="true"></span>
    <span class="legend-pin__dot" aria-hidden="true"></span>
    <span class="legend-pin__label">
      <small>${legend.number} · ${category.label}</small>
      <strong>${escapeHtml(legend.title)}</strong>
    </span>
  `;

  element.addEventListener("click", (event) => {
    event.stopPropagation();
    selectLegend(legend.id);
  });

  const marker = new maplibregl.Marker({
    element,
    anchor: "center"
  })
    .setLngLat([legend.longitude, legend.latitude])
    .addTo(map);

  markerObjects.set(legend.id, { marker, element, legend });
}

function renderMapMarkers() {
  markerObjects.forEach(({ marker }) => marker.remove());
  markerObjects.clear();
  legends.forEach(createStoryMarker);
  updateSelectedElements();
  updateFilteredMarkers();
}

function markMapReady() {
  if (state.mapLoaded) return;
  state.mapLoaded = true;
  window.clearTimeout(state.loadTimer);
  shell.classList.add("is-map-ready");
  mapLoader.classList.add("is-hidden");
}

function showMapError(message = "底图暂时无法载入") {
  if (state.mapLoaded) return;
  window.clearTimeout(state.loadTimer);
  shell.classList.add("has-map-error");
  mapLoader.classList.remove("is-hidden");
  mapLoaderText.textContent = message;
  mapRetry.hidden = false;
}

async function startMap() {
  try {
    const module = await import("maplibre-gl");
    maplibregl = module.default || module;
    maplibregl.setWorkerUrl(maplibreWorkerUrl);
    map = new maplibregl.Map({
      container: mapContainer,
      style: mapStyleUrl,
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
      renderMapMarkers();
      markMapReady();
      updateCoordinateReadout();
      updateZoomReadout();
    });

    map.on("move", () => {
      updateCoordinateReadout();
      updateZoomReadout();
    });

    map.on("zoomend", updateZoomReadout);
    map.on("error", () => showMapError());

    state.loadTimer = window.setTimeout(
      () => showMapError("底图响应超时，故事索引仍可正常浏览"),
      15000
    );
  } catch {
    showMapError("当前浏览器无法初始化 MapLibre，故事索引仍可正常浏览");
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

  const area = legendAreas.find((entry) => entry.id === areaId);
  if (!area) return;
  map.flyTo({
    center: area.center,
    zoom: area.zoom,
    duration: 950,
    essential: true
  });
}

renderLegendList();
startMap();

document.querySelectorAll("[data-legend-filter]").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.legendFilter));
});

document.querySelectorAll("[data-map-area]").forEach((button) => {
  button.addEventListener("click", () => setArea(button.dataset.mapArea));
});

document.querySelector("[data-atlas-zoom-in]").addEventListener("click", () => map?.zoomIn());
document.querySelector("[data-atlas-zoom-out]").addEventListener("click", () => map?.zoomOut());
document.querySelector("[data-atlas-reset]").addEventListener("click", () => setArea("world"));
mapRetry.addEventListener("click", () => window.location.reload());

legendList.addEventListener("click", (event) => {
  const row = event.target.closest("[data-legend-open]");
  if (!row) return;
  selectLegend(row.dataset.legendOpen);
});

document.querySelector("[data-legend-panel-close]").addEventListener("click", () => closePanel());
document.querySelector("[data-legend-prev]").addEventListener("click", () => movePanel(-1));
document.querySelector("[data-legend-next]").addEventListener("click", () => movePanel(1));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.selectedId) {
    event.preventDefault();
    closePanel();
  }
});

window.addEventListener("resize", () => map?.resize());

const hashId = decodeURIComponent(window.location.hash.slice(1));
if (legends.some((legend) => legend.id === hashId)) {
  requestAnimationFrame(() => selectLegend(hashId, { focusMap: false }));
}
