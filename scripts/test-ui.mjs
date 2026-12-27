import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Window } from "happy-dom";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const assets = await readdir(path.join(dist, "assets"));
const nativeFetch = globalThis.fetch;
let importCounter = 0;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function bundlePath(prefix) {
  const file = assets.find(
    (name) =>
      name.startsWith(`${prefix}-`) &&
      name.endsWith(".js") &&
      !name.includes("external-link")
  );
  if (!file) throw new Error(`Unable to find ${prefix} bundle`);
  return path.join(dist, "assets", file);
}

function createPage(url, rootId) {
  const window = new Window({ url });
  const document = window.document;
  document.body.innerHTML = `<div id="${rootId}"></div>`;

  globalThis.window = window;
  globalThis.document = document;
  globalThis.HTMLElement = window.HTMLElement;
  globalThis.Event = window.Event;
  globalThis.MouseEvent = window.MouseEvent;
  globalThis.KeyboardEvent = window.KeyboardEvent;
  globalThis.WheelEvent = window.WheelEvent;
  globalThis.IntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.IntersectionObserver = globalThis.IntersectionObserver;
  globalThis.requestIdleCallback = (callback) => {
    callback();
    return 1;
  };
  window.requestIdleCallback = globalThis.requestIdleCallback;
  globalThis.cancelAnimationFrame = () => {};
  window.matchMedia = () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {}
  });
  window.HTMLElement.prototype.scrollIntoView = () => {};
  window.scrollTo = () => {};

  if (window.HTMLDialogElement) {
    window.HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
    window.HTMLDialogElement.prototype.close = function close() {
      this.open = false;
      this.dispatchEvent(new window.Event("close"));
    };
  }

  globalThis.fetch = async (input, options = {}) => {
    const urlValue = String(input);
    if (urlValue.startsWith("data/")) {
      const body = await readFile(path.join(dist, urlValue));
      return new Response(body, {
        status: 200,
        headers: { "content-type": "application/json" }
      });
    }
    if (
      urlValue.includes("basemaps.cartocdn.com") ||
      urlValue.includes("tiles.openfreemap.org")
    ) {
      return new Response(
        JSON.stringify({ version: 8, sources: {}, layers: [] }),
        {
          status: 200,
          headers: { "content-type": "application/json" }
        }
      );
    }
    return nativeFetch(input, options);
  };

  return { window, document };
}

async function loadBundle(file) {
  importCounter += 1;
  await import(
    `${pathToFileURL(file).href}?ui-test=${importCounter}-${Date.now()}`
  );
}

async function wait(milliseconds) {
  await new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function testHome() {
  const { window, document } = createPage(
    "http://127.0.0.1:4173/",
    "app"
  );
  await loadBundle(bundlePath("main"));
  await wait(100);

  assert(
    document.querySelectorAll("[data-artwork-grid-item]").length === 12,
    "Homepage should render 12 curated works"
  );
  assert(
    document.querySelectorAll(".home-work").length === 3,
    "Homepage should feature three primary collection works"
  );
  assert(
    document.querySelectorAll(".home-time__eras li").length === 5,
    "Homepage should explain the five chronology eras"
  );
  assert(
    Boolean(document.querySelector(".home-stories") && document.querySelector(".home-open")),
    "Homepage should explain the story atlas and open archive"
  );
  assert(
    document.querySelector("[data-catalog-total]")?.textContent === "322",
    "Homepage catalogue count should hydrate to 322"
  );
  assert(
    document.querySelector("[data-legend-total]")?.textContent === "100",
    "Homepage legend count should hydrate to 100"
  );
  assert(
    document.querySelectorAll("[data-timeline-prev]").length === 0,
    "Legacy timeline slider should be removed"
  );

  const search = document.querySelector("[data-search]");
  search.focus();
  search.click();
  const backdrop = document.querySelector("[data-search-backdrop]");
  const shell = document.querySelector(".site-shell");
  const input = document.querySelector("[data-search-panel-input]");
  assert(!backdrop.hidden, "Search dialog should open");
  assert(shell.inert, "Background should be inert while searching");
  assert(document.activeElement === input, "Search input should receive focus");
  input.dispatchEvent(
    new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })
  );
  assert(backdrop.hidden, "Search dialog should close on Escape");
  assert(!shell.inert, "Background inert state should be cleared");
  assert(
    document.activeElement === search,
    "Search should restore focus to its trigger"
  );
}

async function testArchive() {
  const { window, document } = createPage(
    "http://127.0.0.1:4173/archive.html?work=cle-124167",
    "archive-app"
  );
  await loadBundle(bundlePath("archive"));
  await wait(400);

  assert(
    document.querySelector("[data-total-count]")?.textContent === "322",
    "Archive should report 322 works"
  );
  assert(
    document.querySelector("[data-catalog-summary]")?.textContent.includes(
      "第 1 / 27 页"
    ),
    "Archive should expose 27 pages"
  );
  assert(
    Boolean(document.querySelector("[data-archive-viewer-title]")?.textContent),
    "Viewer should open from a work deep link even with no query match"
  );

  document.querySelector("[data-archive-viewer-close]").click();
  const url = new URL(window.location.href);
  assert(!url.searchParams.has("work"), "Closing viewer should clear work query");

  document.querySelector('[data-page="27"]').click();
  await wait(20);
  assert(
    document.querySelectorAll(".archive-card").length === 10,
    "Last archive page should contain 10 works"
  );
}

async function testTimeline() {
  const { window, document } = createPage(
    "http://127.0.0.1:4173/timeline.html",
    "timeline-app"
  );
  await loadBundle(bundlePath("timeline"));
  await wait(300);

  assert(
    document.querySelectorAll("[data-chrono-card]").length === 322,
    "Timeline should render all 322 works"
  );
  assert(
    document.querySelector("[data-year-start]")?.textContent === "1434",
    "Timeline should begin in 1434"
  );
  assert(
    document.querySelector("[data-year-end]")?.textContent === "1997",
    "Timeline should end in 1997"
  );

  document.querySelector('[data-chrono-filter="photo"]').click();
  await wait(20);
  assert(
    document.querySelectorAll("[data-chrono-card]").length === 108,
    "Timeline photo filter should contain 108 works"
  );

  document.querySelector('[data-chrono-filter="painting"]').click();
  await wait(20);
  assert(
    document.querySelectorAll("[data-chrono-card]").length === 214,
    "Timeline painting filter should contain 214 works"
  );

  document.querySelector('[data-era-target="era-modern"]').click();
  assert(window.location.hash === "#era-modern", "Era navigation should update hash");
}

async function testLegends() {
  const { window, document } = createPage(
    "http://127.0.0.1:4173/legends.html",
    "legends-app"
  );
  await loadBundle(bundlePath("legends"));
  await wait(1500);

  assert(
    document.querySelectorAll("[data-legend-open]").length === 100,
    "Legend atlas should render one hundred indexed stories"
  );
  assert(
    document.querySelectorAll("[data-map-area]").length === 10,
    "Legend atlas should expose global and regional map shortcuts"
  );

  document.querySelector('[data-legend-filter="urban"]').click();
  await wait(50);
  assert(
    document.querySelectorAll("[data-legend-open]").length === 9,
    "Urban legend filter should contain nine stories"
  );

  const area = document.querySelector("[data-legend-area-filter]");
  area.value = "north-america";
  area.dispatchEvent(new window.Event("change", { bubbles: true }));
  await wait(50);
  assert(
    document.querySelectorAll("[data-legend-open]").length === 1,
    "Category and area filters should combine"
  );

  const search = document.querySelector("[data-legend-search]");
  search.value = "天蛾";
  search.dispatchEvent(new window.Event("input", { bubbles: true }));
  await wait(500);
  assert(
    document.querySelectorAll("[data-legend-open]").length === 1,
    "Legend search should match a title and combine with active filters"
  );

  document.querySelector("[data-legend-open]").click();
  await wait(100);
  assert(
    document.querySelector("[data-legend-panel]").classList.contains("is-open"),
    "Selecting a story should open the detail panel"
  );
  assert(
    document.querySelector("#legend-panel-title")?.textContent === "天蛾人",
    "Story preview should render from the lightweight catalogue"
  );
  assert(
    document
      .querySelector(".legend-panel__read")
      ?.getAttribute("href")
      ?.includes("story.html?id=mothman"),
    "Story preview should link to the complete-text reader"
  );
}

async function testStoryReader() {
  const { window, document } = createPage(
    "http://127.0.0.1:4173/story.html?id=white-snake",
    "story-app"
  );
  await loadBundle(bundlePath("story"));
  await wait(500);

  assert(
    document.querySelectorAll("[data-reader-select]").length >= 100,
    "Story reader should expose the complete-text catalogue"
  );
  assert(
    document.querySelector(".reader-article h1")?.textContent === "白蛇传",
    "Story reader should load a story from the URL"
  );
  assert(
    document.querySelectorAll(".reader-article__body p").length > 5,
    "Story reader should render the expanded Markdown body"
  );

  document
    .querySelector('.reader-index__item[data-reader-select="mothman"]')
    .click();
  await wait(300);
  assert(
    document.querySelector(".reader-article h1")?.textContent === "天蛾人",
    "Story reader navigation should load another full story"
  );
}

try {
  await testHome();
  await testArchive();
  await testTimeline();
  await testLegends();
  await testStoryReader();
  console.log(
    "UI smoke tests OK: homepage, archive, deep links, timeline, legend atlas, and story reader."
  );
} finally {
  globalThis.fetch = nativeFetch;
}
