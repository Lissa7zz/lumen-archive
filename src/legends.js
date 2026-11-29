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
  legendCategories,
  legends
} from "./data/legends.js";

const app = document.querySelector("#legends-app");

const worldMap = `
  <svg
    class="atlas-map"
    viewBox="0 0 1600 900"
    role="img"
    aria-label="世界地图，日本列岛目前收录十则传说"
    preserveAspectRatio="xMidYMid meet"
  >
    <defs>
      <pattern id="atlas-dots" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="rgba(233,229,218,.16)"></circle>
      </pattern>
      <pattern id="atlas-land" width="14" height="14" patternUnits="userSpaceOnUse">
        <path d="M0 14 14 0" stroke="rgba(233,229,218,.035)" stroke-width="1"></path>
      </pattern>
    </defs>

    <rect class="atlas-map__ocean" x="0" y="0" width="1600" height="900"></rect>
    <g class="atlas-map__grid" aria-hidden="true">
      <path d="M0 150H1600M0 300H1600M0 450H1600M0 600H1600M0 750H1600"></path>
      <path d="M200 0V900M400 0V900M600 0V900M800 0V900M1000 0V900M1200 0V900M1400 0V900"></path>
    </g>

    <g class="atlas-map__continents">
      <path d="M69 174 120 128 211 106 287 125 335 155 376 190 355 225 320 239 301 278 274 297 258 340 231 357 210 337 203 306 177 290 161 258 135 246 119 218 91 207Z"></path>
      <path d="M195 370 242 345 273 361 252 397 262 439 253 480 269 529 292 571 274 587 248 558 230 520 211 480 199 440 203 405Z"></path>
      <path d="M306 71 354 52 393 62 407 91 386 125 353 136 319 118 297 97Z"></path>
      <path d="M459 149 530 113 611 92 693 96 780 112 871 121 951 111 1038 126 1113 146 1190 145 1278 166 1360 203 1392 239 1361 265 1300 280 1248 295 1191 302 1148 327 1097 315 1051 292 1008 314 967 298 936 270 891 268 849 299 800 286 761 252 720 267 689 241 650 225 617 212 577 225 548 210 517 217 484 193 453 169Z"></path>
      <path d="M585 313 650 285 712 300 761 343 782 405 763 468 735 519 705 563 677 542 654 496 625 458 595 413 572 355Z"></path>
      <path d="M764 296 807 307 836 341 823 377 799 371 774 343 755 321Z"></path>
      <path d="M872 333 918 326 945 343 952 374 931 397 903 389 877 365Z"></path>
      <path d="M989 446 1024 431 1058 442 1078 469 1061 492 1027 487 998 471Z"></path>
      <path d="M1190 509 1265 480 1332 504 1360 549 1337 589 1272 610 1204 596 1172 554Z"></path>
      <path d="M1371 385 1385 369 1398 380 1393 398 1377 402Z"></path>
      <path d="M276 859 366 829 512 820 663 837 813 821 976 831 1140 817 1283 841 1404 860 1439 900 230 900Z"></path>
      <path d="M1249 375 1267 366 1283 381 1274 397 1257 402Z"></path>
      <path d="M958 176 984 166 1001 183 989 201 966 198Z"></path>
    </g>

    <g class="atlas-map__islands">
      <path d="M1352 321 1362 309 1374 314 1373 330 1361 342 1350 338Z"></path>
      <path d="M1388 303 1404 292 1417 300 1414 316 1397 324 1384 317Z"></path>
      <path d="M1419 205 1431 196 1441 203 1439 219 1427 224 1417 217Z"></path>
      <path d="M1410 235 1400 245 1394 259 1402 268 1415 263 1421 249Z"></path>
      <path d="M1387 253 1391 238 1403 229 1416 233 1430 246 1423 263 1407 271 1393 275 1388 291 1377 286 1379 272 1372 264 1378 252Z"></path>
      <path d="M1357 292 1365 282 1378 286 1382 299 1372 307 1361 306Z"></path>
      <path d="M1341 344 1351 336 1362 339 1361 351 1349 360 1336 356Z"></path>
      <path d="M1433 251 1446 244 1454 249 1451 260 1439 263Z"></path>
      <path d="M1296 409 1314 399 1332 406 1328 421 1310 430 1292 422Z"></path>
      <path d="M1060 408 1082 395 1105 401 1123 424 1108 444 1081 435 1062 420Z"></path>
      <path d="M1067 454 1090 439 1113 449 1108 469 1082 480 1061 470Z"></path>
    </g>

    <g class="atlas-map__routes" aria-hidden="true">
      <path d="M200 445 Q600 295 1135 416 T1460 360"></path>
      <path d="M286 540 Q650 490 980 472 T1370 268"></path>
    </g>

    <g class="atlas-map__labels" aria-hidden="true">
      <text x="176" y="231">NORTH AMERICA</text>
      <text x="220" y="478">SOUTH AMERICA</text>
      <text x="605" y="240">EUROPE / ASIA</text>
      <text x="618" y="426">AFRICA</text>
      <text x="1191" y="558">AUSTRALIA</text>
      <text x="1085" y="221">PACIFIC</text>
      <text x="385" y="402">ATLANTIC</text>
      <text x="1462" y="318">JAPAN</text>
    </g>

    <g class="atlas-map__compass" transform="translate(1495 775)" aria-hidden="true">
      <circle cx="0" cy="0" r="38"></circle>
      <path d="M0-52V52M-52 0H52"></path>
      <path class="atlas-map__compass-needle" d="M0-38 8 0 0 38-8 0Z"></path>
      <text x="0" y="-62">N</text>
    </g>
  </svg>
`;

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
            <p class="eyebrow">Story Atlas / 异闻地图</p>
            <h1>传说，也有<br />自己的坐标</h1>
          </div>
          <div class="atlas-heading__aside">
            <p>
              从高天原到昭和街头，先在世界的尺度上辨认方向，
              再靠近日本列岛，逐一打开神话、怪谈与都市传说。
            </p>
            <dl>
              <div><dt>当前地域</dt><dd>日本</dd></div>
              <div><dt>故事</dt><dd>${String(legends.length).padStart(2, "0")} 则</dd></div>
              <div><dt>类型</dt><dd>03 类</dd></div>
            </dl>
          </div>
        </div>

        <div
          class="atlas-map-shell"
          data-atlas-shell
          tabindex="0"
          role="application"
          aria-label="可缩放的世界传说地图，使用滚轮或加减按钮缩放，方向键移动"
        >
          <div class="atlas-map-meta">
            <span>World Folklore Index</span>
            <span>35°N / 138°E</span>
          </div>

          <div class="atlas-stage" data-atlas-stage>
            ${worldMap}
            <div class="atlas-marker-layer" data-atlas-markers></div>
            <button
              class="atlas-region"
              type="button"
              data-atlas-region
              aria-label="放大至日本列岛，查看十则传说"
            >
              <span class="atlas-region__ring"></span>
              <span class="atlas-region__core"></span>
              <span class="atlas-region__label">
                <small>日本列岛</small>
                <strong>${String(legends.length).padStart(2, "0")} 则传说</strong>
              </span>
            </button>
          </div>

          <div class="atlas-coordinate" aria-hidden="true">
            <span data-atlas-longitude>138.0° E</span>
            <span data-atlas-latitude>35.0° N</span>
          </div>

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

          <div class="atlas-key" aria-label="故事类型图例">
            ${legendCategories
              .map(
                (category) => `
                  <span><i style="--legend-color:${category.color}"></i>${category.label}</span>
                `
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="legend-index" id="legend-index" aria-labelledby="legend-index-title">
        <div class="legend-index__heading">
          <div>
            <p class="eyebrow">Index / 故事索引</p>
            <h2 id="legend-index-title">十则日本异闻</h2>
          </div>
          <p>
            神话解释世界，怪谈保存恐惧，都市传说则把陌生感带进熟悉的街道。
            当前先以日本为一组样本，继续观察地图浏览的效果。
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
        <h2 id="atlas-note-title">先看见距离，再进入故事</h2>
        <div class="atlas-note__copy">
          <p>
            地图采用简化世界轮廓，不用于精确导航。一个地点往往会对应多个版本，
            因此坐标指向的是故事在地方记忆中的代表区域，而不是唯一的“真正发生地”。
          </p>
          <p>
            这一版以十则日本传说测试缩放、地点聚合、故事索引和详情阅读。
            后续可以按地域继续加入世界各地的神话与城市怪谈，并把当前的单点标记扩展为区域档案。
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
const stage = document.querySelector("[data-atlas-stage]");
const markerLayer = document.querySelector("[data-atlas-markers]");
const regionButton = document.querySelector("[data-atlas-region]");
const zoomInButton = document.querySelector("[data-atlas-zoom-in]");
const zoomOutButton = document.querySelector("[data-atlas-zoom-out]");
const resetButton = document.querySelector("[data-atlas-reset]");
const zoomReadout = document.querySelector("[data-atlas-zoom-readout]");
const longitudeReadout = document.querySelector("[data-atlas-longitude]");
const latitudeReadout = document.querySelector("[data-atlas-latitude]");
const legendList = document.querySelector("[data-legend-list]");
const panel = document.querySelector("[data-legend-panel]");
const panelContent = document.querySelector("[data-legend-panel-content]");
const panelIndex = document.querySelector("[data-legend-panel-index]");

const state = {
  zoom: 1,
  panX: 0,
  panY: 0,
  selectedId: null,
  filter: "all",
  pointers: new Map(),
  gesture: null,
  animationTimer: 0,
  lastFocusedElement: null
};

const mapSize = { width: 1600, height: 900 };
const japanCenter = { longitude: 139.2, latitude: 36.0 };

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}

function legendPoint(legend) {
  return {
    x: ((legend.longitude + 180) / 360) * mapSize.width,
    y: ((90 - legend.latitude) / 180) * mapSize.height
  };
}

function fitStage() {
  const scale = Math.min(
    shell.clientWidth / mapSize.width,
    shell.clientHeight / mapSize.height
  );
  stage.style.width = `${mapSize.width * scale}px`;
  stage.style.height = `${mapSize.height * scale}px`;
}

function renderedCenter() {
  const width = stage.offsetWidth || shell.clientWidth || 1;
  const height = stage.offsetHeight || shell.clientHeight || 1;
  const x = ((width / 2 - state.panX / state.zoom) / width) * mapSize.width;
  const y = ((height / 2 - state.panY / state.zoom) / height) * mapSize.height;
  const longitude = (x / mapSize.width) * 360 - 180;
  const latitude = 90 - (y / mapSize.height) * 180;
  return { longitude, latitude };
}

function renderMarkers() {
  markerLayer.innerHTML = legends
    .map((legend) => {
      const point = legendPoint(legend);
      const category = getLegendCategory(legend.category);
      return `
        <button
          class="atlas-marker"
          type="button"
          data-legend-marker="${legend.id}"
          style="
            --marker-x:${(point.x / mapSize.width) * 100}%;
            --marker-y:${(point.y / mapSize.height) * 100}%;
            --marker-color:${category.color};
          "
          aria-label="${escapeHtml(legend.title)}，${escapeHtml(legend.location)}"
        >
          <span class="atlas-marker__pulse"></span>
          <span class="atlas-marker__dot"></span>
          <span class="atlas-marker__label">
            <small>${String(legends.indexOf(legend) + 1).padStart(2, "0")} · ${category.label}</small>
            <strong>${escapeHtml(legend.title)}</strong>
          </span>
        </button>
      `;
    })
    .join("");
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
          <span class="legend-row__place">${escapeHtml(legend.location)}</span>
          <span class="legend-row__period">${escapeHtml(legend.period)}</span>
          <i class="legend-row__arrow" data-lucide="arrow-right" aria-hidden="true"></i>
        </button>
      `;
    })
    .join("");

  refreshIcons();
}

function updateMarkerScale() {
  const markerScale = clamp(1 / state.zoom, 0.14, 1);
  markerLayer.style.setProperty("--marker-scale", markerScale.toFixed(3));
}

function updateCoordinateReadout() {
  let longitude;
  let latitude;

  if (state.selectedId) {
    const selected = legends.find((legend) => legend.id === state.selectedId);
    longitude = selected.longitude;
    latitude = selected.latitude;
  } else {
    const center = renderedCenter();
    longitude = center.longitude;
    latitude = center.latitude;
  }

  longitudeReadout.textContent = `${Math.abs(longitude).toFixed(1)}° ${longitude >= 0 ? "E" : "W"}`;
  latitudeReadout.textContent = `${Math.abs(latitude).toFixed(1)}° ${latitude >= 0 ? "N" : "S"}`;
}

function updateZoomState() {
  zoomReadout.textContent = `${Math.round(state.zoom * 100)}%`;
  zoomOutButton.disabled = state.zoom <= 1.01;
  resetButton.disabled = state.zoom <= 1.01 && Math.abs(state.panX) < 1 && Math.abs(state.panY) < 1;
  shell.classList.toggle("is-navigating", state.zoom > 1.04);
  shell.classList.toggle("is-japan-view", state.zoom >= 2.35);
  shell.classList.toggle("is-detail-view", state.zoom >= 4.2);
  regionButton.classList.toggle("is-hidden", state.zoom >= 2.35);
  updateMarkerScale();
  updateCoordinateReadout();
}

function clampCamera() {
  if (state.zoom <= 1.01) {
    state.panX = 0;
    state.panY = 0;
    return;
  }

  const width = stage.offsetWidth || shell.clientWidth || 1;
  const height = stage.offsetHeight || shell.clientHeight || 1;
  const maximumX = Math.max(0, (width * state.zoom - shell.clientWidth) / 2);
  const maximumY = Math.max(0, (height * state.zoom - shell.clientHeight) / 2);
  state.panX = clamp(state.panX, -maximumX, maximumX);
  state.panY = clamp(state.panY, -maximumY, maximumY);
}

function applyCamera(animate = false) {
  clampCamera();
  shell.scrollLeft = 0;
  shell.scrollTop = 0;
  window.clearTimeout(state.animationTimer);
  stage.classList.toggle("is-animating", animate);
  const baseX = (shell.clientWidth - stage.offsetWidth * state.zoom) / 2;
  const baseY = (shell.clientHeight - stage.offsetHeight * state.zoom) / 2;
  stage.style.left = `${baseX + state.panX}px`;
  stage.style.top = `${baseY + state.panY}px`;
  stage.style.transform = `scale(${state.zoom})`;
  updateZoomState();

  if (animate) {
    state.animationTimer = window.setTimeout(() => {
      stage.classList.remove("is-animating");
    }, 620);
  }
}

function centerMapAt(longitude, latitude, targetZoom, animate = true) {
  const x = ((longitude + 180) / 360) * mapSize.width;
  const y = ((90 - latitude) / 180) * mapSize.height;
  const width = stage.offsetWidth || shell.clientWidth || 1;
  const height = stage.offsetHeight || shell.clientHeight || 1;
  const pointX = (x / mapSize.width) * width - width / 2;
  const pointY = (y / mapSize.height) * height - height / 2;

  state.zoom = clamp(targetZoom, 1, 8);
  state.panX = -pointX * state.zoom;
  state.panY = -pointY * state.zoom;
  applyCamera(animate);
}

function setZoom(nextZoom, focalPoint = null, animate = false) {
  const previousZoom = state.zoom;
  const targetZoom = clamp(nextZoom, 1, 8);
  if (Math.abs(targetZoom - previousZoom) < 0.001) return;

  if (focalPoint) {
    const rect = shell.getBoundingClientRect();
    const focalX = focalPoint.clientX - (rect.left + rect.width / 2);
    const focalY = focalPoint.clientY - (rect.top + rect.height / 2);
    const ratio = targetZoom / previousZoom;
    state.panX = focalX - (focalX - state.panX) * ratio;
    state.panY = focalY - (focalY - state.panY) * ratio;
  } else {
    const ratio = targetZoom / previousZoom;
    state.panX *= ratio;
    state.panY *= ratio;
  }

  state.zoom = targetZoom;
  if (targetZoom <= 1.01) {
    state.panX = 0;
    state.panY = 0;
  }
  applyCamera(animate);
}

function focusJapan(animate = true) {
  centerMapAt(japanCenter.longitude, japanCenter.latitude, 5.35, animate);
}

function resetView(animate = true) {
  state.selectedId = null;
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;
  applyCamera(animate);
  updateSelectedElements();
  closePanel(false);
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

function updateSelectedElements() {
  document.querySelectorAll("[data-legend-marker]").forEach((marker) => {
    const active = marker.dataset.legendMarker === state.selectedId;
    marker.classList.toggle("is-selected", active);
    marker.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-legend-open]").forEach((row) => {
    const active = row.dataset.legendOpen === state.selectedId;
    row.classList.toggle("is-selected", active);
    row.setAttribute("aria-pressed", String(active));
  });
}

function renderPanel(legend) {
  const category = getLegendCategory(legend.category);
  const index = legends.findIndex((entry) => entry.id === legend.id);
  panelIndex.textContent = `${legend.number} / ${String(legends.length).padStart(2, "0")}`;
  panelContent.innerHTML = `
    <p class="legend-panel__type" style="--legend-color:${category.color}">
      <i></i>${category.label} · ${escapeHtml(legend.region)}
    </p>
    <h2 id="legend-panel-title">${escapeHtml(legend.title)}</h2>
    <p class="legend-panel__alt">${escapeHtml(legend.titleAlt)}</p>
    <p class="legend-panel__lead">${escapeHtml(legend.lead)}</p>
    <dl class="legend-panel__facts">
      <div><dt>地点</dt><dd>${escapeHtml(legend.location)}</dd></div>
      <div><dt>时期 / 载体</dt><dd>${escapeHtml(legend.period)}</dd></div>
      <div><dt>坐标</dt><dd>${legend.latitude.toFixed(2)}° N / ${legend.longitude.toFixed(2)}° E</dd></div>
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

function openPanel(legend, focusPanel = false) {
  if (!state.selectedId) state.lastFocusedElement = document.activeElement;
  state.selectedId = legend.id;
  renderPanel(legend);
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  shell.classList.add("has-selection");
  updateSelectedElements();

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

  const shouldFocusMap = options.focusMap ?? true;
  const targetZoom = Math.max(state.zoom, 4.9);
  centerMapAt(legend.longitude, legend.latitude, targetZoom, true);
  openPanel(legend, options.focusPanel ?? false);
  history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}#${legend.id}`
  );

  if (shouldFocusMap && window.matchMedia("(max-width: 760px)").matches) {
    shell.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function movePanel(direction) {
  if (!state.selectedId) return;
  const index = legends.findIndex((legend) => legend.id === state.selectedId);
  const next = legends[(index + direction + legends.length) % legends.length];
  selectLegend(next.id, { focusMap: false });
}

function beginPinch() {
  const points = [...state.pointers.values()];
  if (points.length < 2) return;
  state.gesture = {
    type: "pinch",
    distance: Math.max(1, Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y))
  };
}

function handlePointerDown(event) {
  if (event.button !== 0 && event.pointerType === "mouse") return;
  if (event.target.closest("button")) return;

  stage.setPointerCapture?.(event.pointerId);
  state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

  if (state.pointers.size === 1) {
    state.gesture = {
      type: "pan",
      x: event.clientX,
      y: event.clientY,
      panX: state.panX,
      panY: state.panY,
      moved: false
    };
  } else if (state.pointers.size === 2) {
    beginPinch();
  }
}

function handlePointerMove(event) {
  const pointer = state.pointers.get(event.pointerId);
  if (!pointer) return;
  pointer.x = event.clientX;
  pointer.y = event.clientY;

  const points = [...state.pointers.values()];
  if (points.length >= 2 && state.gesture?.type === "pinch") {
    const distance = Math.max(1, Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y));
    const midpoint = {
      clientX: (points[0].x + points[1].x) / 2,
      clientY: (points[0].y + points[1].y) / 2
    };
    setZoom(state.zoom * (distance / state.gesture.distance), midpoint, false);
    state.gesture.distance = distance;
    return;
  }

  if (state.gesture?.type !== "pan" || state.zoom <= 1.01) return;
  const deltaX = event.clientX - state.gesture.x;
  const deltaY = event.clientY - state.gesture.y;
  if (Math.abs(deltaX) + Math.abs(deltaY) > 3) state.gesture.moved = true;
  state.panX = state.gesture.panX + deltaX;
  state.panY = state.gesture.panY + deltaY;
  applyCamera(false);
}

function handlePointerUp(event) {
  state.pointers.delete(event.pointerId);
  if (state.pointers.size === 0) {
    state.gesture = null;
  } else if (state.pointers.size === 1) {
    const pointer = [...state.pointers.values()][0];
    state.gesture = {
      type: "pan",
      x: pointer.x,
      y: pointer.y,
      panX: state.panX,
      panY: state.panY,
      moved: true
    };
  }
}

renderMarkers();
renderLegendList();
fitStage();
applyCamera(false);

document.querySelectorAll("[data-legend-filter]").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.legendFilter));
});

regionButton.addEventListener("click", () => focusJapan(true));

zoomInButton.addEventListener("click", () => {
  if (state.zoom <= 1.01) {
    focusJapan(true);
    return;
  }
  setZoom(state.zoom * 1.45, null, true);
});

zoomOutButton.addEventListener("click", () => {
  const target = state.zoom / 1.45;
  if (target <= 1.05) {
    resetView(true);
    return;
  }
  setZoom(target, null, true);
});

resetButton.addEventListener("click", () => resetView(true));

markerLayer.addEventListener("click", (event) => {
  const marker = event.target.closest("[data-legend-marker]");
  if (!marker) return;
  selectLegend(marker.dataset.legendMarker);
});

legendList.addEventListener("click", (event) => {
  const row = event.target.closest("[data-legend-open]");
  if (!row) return;
  selectLegend(row.dataset.legendOpen, { focusMap: true });
});

document.querySelector("[data-legend-panel-close]").addEventListener("click", () => closePanel());
document.querySelector("[data-legend-prev]").addEventListener("click", () => movePanel(-1));
document.querySelector("[data-legend-next]").addEventListener("click", () => movePanel(1));

shell.addEventListener("pointerdown", handlePointerDown);
shell.addEventListener("pointermove", handlePointerMove);
shell.addEventListener("pointerup", handlePointerUp);
shell.addEventListener("pointercancel", handlePointerUp);

shell.addEventListener(
  "wheel",
  (event) => {
    if (event.target.closest(".atlas-zoom")) return;
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * 0.0016);
    setZoom(state.zoom * factor, event, false);
  },
  { passive: false }
);

shell.addEventListener("keydown", (event) => {
  if (event.target.closest("button")) return;
  const panStep = 58;

  if (event.key === "+" || event.key === "=") {
    event.preventDefault();
    setZoom(state.zoom * 1.35, null, true);
  } else if (event.key === "-" || event.key === "_") {
    event.preventDefault();
    setZoom(state.zoom / 1.35, null, true);
  } else if (event.key === "0") {
    event.preventDefault();
    resetView(true);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    state.panX += panStep;
    applyCamera(true);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    state.panX -= panStep;
    applyCamera(true);
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    state.panY += panStep;
    applyCamera(true);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    state.panY -= panStep;
    applyCamera(true);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.selectedId) {
    event.preventDefault();
    closePanel();
  }
});

window.addEventListener("resize", () => {
  const center = renderedCenter();
  fitStage();
  centerMapAt(center.longitude, center.latitude, state.zoom, false);
});

const hashId = decodeURIComponent(window.location.hash.slice(1));
if (legends.some((legend) => legend.id === hashId)) {
  requestAnimationFrame(() => selectLegend(hashId, { focusMap: false }));
}
