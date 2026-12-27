import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import { legends } from "../src/data/legends.js";
import { expandedLegends } from "../src/data/legend-expansion.js";
import {
  legendAreas,
  legendCategories
} from "../src/data/legend-taxonomy.js";

const root = path.resolve(import.meta.dirname, "..");
const outputDir = path.join(root, "public", "data", "legends");
const chunkDir = path.join(outputDir, "chunks");
const contentPath = path.join(
  root,
  "content",
  "legends",
  "world-legends.md"
);
const chunkSize = 1;
const allLegends = [...legends, ...expandedLegends];
const categoryIds = new Set(legendCategories.map((category) => category.id));
const areaIds = new Set(legendAreas.map((area) => area.id));
const ids = new Set();

const expandedSource = await readFile(contentPath, "utf8");
const sectionMatches = [
  ...expandedSource.matchAll(/^##\s+(\d{2})\s+(.+?)\s+·\s+(.+)\r?$/gm)
];
const expandedSections = new Map();

for (let index = 0; index < sectionMatches.length; index += 1) {
  const match = sectionMatches[index];
  const next = sectionMatches[index + 1];
  const postscriptIndex = expandedSource.indexOf("\n## 后记", match.index);
  const end = next?.index ?? postscriptIndex;
  if (end < 0) throw new Error(`Unable to find end of legend ${match[1]}`);

  const raw = expandedSource
    .slice(match.index + match[0].length, end)
    .replace(/\n---\s*$/, "")
    .trim();
  const lines = raw.split(/\r?\n/);
  const idLine = lines.find((line) => line.startsWith("编号 "));
  const coordinateLine = lines.find((line) => line.startsWith("坐标 "));
  if (!idLine || !coordinateLine) {
    throw new Error(`Missing archive metadata for legend ${match[1]}`);
  }

  const motif = idLine.replace(/^编号\s+\S+?｜母题\s+/, "").trim();
  const coordinateAndSpan = coordinateLine.replace(/^坐标\s+/, "");
  const [coordinateLabel, span = ""] = coordinateAndSpan.split("｜跨度 ");
  const coordinateMatch = coordinateLabel.match(
    /([南北])纬\s*([\d.]+)°?[，,]\s*([东西])经\s*([\d.]+)°?/
  );
  const latitude = coordinateMatch
    ? Number(coordinateMatch[2]) * (coordinateMatch[1] === "南" ? -1 : 1)
    : null;
  const longitude = coordinateMatch
    ? Number(coordinateMatch[4]) * (coordinateMatch[3] === "西" ? -1 : 1)
    : null;
  const markdown = lines
    .filter((line) => line !== idLine && line !== coordinateLine)
    .join("\n")
    .trim();

  expandedSections.set(match[1], {
    title: match[2].trim(),
    titleAlt: match[3].trim(),
    motif,
    coordinateLabel: coordinateLabel.trim(),
    span: span.trim(),
    markdown,
    html: marked.parse(markdown, { gfm: true }),
    plainText: markdown
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/[*_`>#]/g, "")
      .replace(/\[|\]/g, "")
      .replace(/\s+/g, " ")
      .trim(),
    latitude,
    longitude
  });
}

if (expandedSections.size !== legends.length) {
  throw new Error(
    `Expanded source has ${expandedSections.size} stories; expected ${legends.length}`
  );
}

for (const legend of expandedLegends) {
  const markdown = [
    legend.lead,
    ...legend.story,
    `**流传注记**：${legend.note}`
  ].join("\n\n");
  expandedSections.set(legend.number, {
    title: legend.title,
    titleAlt: legend.titleAlt,
    motif: legend.motif,
    coordinateLabel: `${Math.abs(legend.latitude).toFixed(2)}° ${
      legend.latitude >= 0 ? "N" : "S"
    } / ${Math.abs(legend.longitude).toFixed(2)}° ${
      legend.longitude >= 0 ? "E" : "W"
    }`,
    span: legend.period,
    markdown,
    html: marked.parse(markdown, { gfm: true }),
    plainText: markdown
      .replace(/[*_`>#]/g, "")
      .replace(/\[|\]/g, "")
      .replace(/\s+/g, " ")
      .trim(),
    latitude: legend.latitude,
    longitude: legend.longitude
  });
}

for (const legend of allLegends) {
  if (!legend.id || ids.has(legend.id)) {
    throw new Error(`Duplicate or missing legend id: ${legend.id}`);
  }
  ids.add(legend.id);
  const expanded = expandedSections.get(legend.number);
  if (!expanded || expanded.title !== legend.title) {
    throw new Error(
      `Expanded story mismatch for ${legend.number} / ${legend.id}`
    );
  }

  if (!categoryIds.has(legend.category)) {
    throw new Error(`Unknown category for ${legend.id}: ${legend.category}`);
  }
  if (!areaIds.has(legend.area)) {
    throw new Error(`Unknown area for ${legend.id}: ${legend.area}`);
  }
  if (
    !Number.isFinite(legend.longitude) ||
    legend.longitude < -180 ||
    legend.longitude > 180 ||
    !Number.isFinite(legend.latitude) ||
    legend.latitude < -90 ||
    legend.latitude > 90
  ) {
    throw new Error(`Invalid coordinates for ${legend.id}`);
  }
  if (!Array.isArray(legend.story) || legend.story.length === 0) {
    throw new Error(`Missing story body for ${legend.id}`);
  }
  if (
    !Number.isFinite(expanded.longitude) ||
    !Number.isFinite(expanded.latitude)
  ) {
    throw new Error(`Expanded story coordinates are invalid: ${legend.id}`);
  }
}

await rm(outputDir, { recursive: true, force: true });
await mkdir(chunkDir, { recursive: true });

const chunks = [];
const catalog = [];
const searchIndex = [];

for (let offset = 0; offset < allLegends.length; offset += chunkSize) {
  const number = chunks.length + 1;
  const fileName = `legends-${String(number).padStart(3, "0")}.json`;
  const file = `data/legends/chunks/${fileName}`;
  const chunkLegends = allLegends.slice(offset, offset + chunkSize);
  const chunkRecords = chunkLegends.map((legend) => {
    const expanded = expandedSections.get(legend.number);
    return {
      ...legend,
      longitude: expanded.longitude,
      latitude: expanded.latitude,
      motif: expanded.motif,
      coordinateLabel: expanded.coordinateLabel,
      span: expanded.span,
      fullHtml: expanded.html,
      textLength: expanded.plainText.length
    };
  });

  await writeFile(
    path.join(chunkDir, fileName),
    `${JSON.stringify(chunkRecords, null, 2)}\n`
  );

  chunks.push({
    file,
    count: chunkLegends.length,
    firstNumber: chunkLegends[0].number,
    lastNumber: chunkLegends.at(-1).number
  });

  for (const legend of chunkLegends) {
    const expanded = expandedSections.get(legend.number);
    const category = legendCategories.find(
      (entry) => entry.id === legend.category
    );
    const area = legendAreas.find((entry) => entry.id === legend.area);
    catalog.push({
      id: legend.id,
      number: legend.number,
      title: legend.title,
      titleAlt: legend.titleAlt,
      category: legend.category,
      categoryLabel: category.label,
      area: legend.area,
      areaLabel: area.label,
      country: legend.country,
      location: legend.location,
      region: legend.region,
      longitude: expanded.longitude,
      latitude: expanded.latitude,
      period: legend.period,
      lead: legend.lead,
      note: legend.note,
      motif: expanded.motif,
      coordinateLabel: expanded.coordinateLabel,
      span: expanded.span,
      readingMinutes: Math.max(1, Math.ceil(expanded.plainText.length / 500)),
      storyUrl: `story.html?id=${encodeURIComponent(legend.id)}`,
      chunk: file
    });
    searchIndex.push({
      id: legend.id,
      title: legend.title,
      titleAlt: legend.titleAlt,
      category: legend.category,
      area: legend.area,
      country: legend.country,
      location: legend.location,
      region: legend.region,
      period: legend.period,
      lead: legend.lead,
      text: [
        legend.title,
        legend.titleAlt,
        legend.category,
        category.label,
        legend.country,
        legend.location,
        legend.region,
        legend.period,
        legend.lead,
        ...legend.story,
        legend.note,
        expanded.motif,
        expanded.span,
        expanded.plainText
      ]
        .join(" ")
        .toLocaleLowerCase("zh-CN")
    });
  }
}

const countryCounts = [...new Set(allLegends.map((legend) => legend.country))]
  .sort((first, second) => first.localeCompare(second, "zh-CN"))
  .map((country) => {
    const countryLegends = allLegends.filter(
      (legend) => legend.country === country
    );
    return {
      id: country,
      label: country,
      count: countryLegends.length,
      areaIds: [...new Set(countryLegends.map((legend) => legend.area))]
    };
  });

const manifest = {
  total: allLegends.length,
  chunkSize,
  countryCount: countryCounts.length,
  categories: legendCategories.map((category) => ({
    ...category,
    count: allLegends.filter((legend) => legend.category === category.id).length
  })),
  areas: legendAreas.map((area) => ({
    ...area,
    count: allLegends.filter((legend) => legend.area === area.id).length
  })),
  countries: countryCounts,
  chunks
};

await writeFile(
  path.join(outputDir, "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`
);
await writeFile(
  path.join(outputDir, "catalog.json"),
  `${JSON.stringify(catalog, null, 2)}\n`
);
await writeFile(
  path.join(outputDir, "search-index.json"),
  `${JSON.stringify(searchIndex)}\n`
);

console.log(
  `Generated ${allLegends.length} legend records, ${chunks.length} story chunks, ` +
    `and a ${searchIndex.length}-record legend search index`
);
