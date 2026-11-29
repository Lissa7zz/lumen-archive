import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { legends } from "../src/data/legends.js";
import {
  legendAreas,
  legendCategories
} from "../src/data/legend-taxonomy.js";

const root = path.resolve(import.meta.dirname, "..");
const outputDir = path.join(root, "public", "data", "legends");
const chunkDir = path.join(outputDir, "chunks");
const chunkSize = 10;
const categoryIds = new Set(legendCategories.map((category) => category.id));
const areaIds = new Set(legendAreas.map((area) => area.id));
const ids = new Set();

for (const legend of legends) {
  if (!legend.id || ids.has(legend.id)) {
    throw new Error(`Duplicate or missing legend id: ${legend.id}`);
  }
  ids.add(legend.id);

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
}

await rm(outputDir, { recursive: true, force: true });
await mkdir(chunkDir, { recursive: true });

const chunks = [];
const catalog = [];
const searchIndex = [];

for (let offset = 0; offset < legends.length; offset += chunkSize) {
  const number = chunks.length + 1;
  const fileName = `legends-${String(number).padStart(3, "0")}.json`;
  const file = `data/legends/chunks/${fileName}`;
  const chunkLegends = legends.slice(offset, offset + chunkSize);

  await writeFile(
    path.join(chunkDir, fileName),
    `${JSON.stringify(chunkLegends, null, 2)}\n`
  );

  chunks.push({
    file,
    count: chunkLegends.length,
    firstNumber: chunkLegends[0].number,
    lastNumber: chunkLegends.at(-1).number
  });

  for (const legend of chunkLegends) {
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
      longitude: legend.longitude,
      latitude: legend.latitude,
      period: legend.period,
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
        legend.note
      ]
        .join(" ")
        .toLocaleLowerCase("zh-CN")
    });
  }
}

const countryCounts = [...new Set(legends.map((legend) => legend.country))]
  .sort((first, second) => first.localeCompare(second, "zh-CN"))
  .map((country) => {
    const countryLegends = legends.filter(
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
  total: legends.length,
  chunkSize,
  countryCount: countryCounts.length,
  categories: legendCategories.map((category) => ({
    ...category,
    count: legends.filter((legend) => legend.category === category.id).length
  })),
  areas: legendAreas.map((area) => ({
    ...area,
    count: legends.filter((legend) => legend.area === area.id).length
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
  `Generated ${legends.length} legend records, ${chunks.length} story chunks, ` +
    `and a ${searchIndex.length}-record legend search index`
);
