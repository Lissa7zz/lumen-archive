export const legendCategories = [
  { id: "myth", label: "神话", color: "#84a9a0" },
  { id: "folk", label: "民间怪谈", color: "#e35434" },
  { id: "urban", label: "都市怪谈", color: "#d6b86e" }
];

export const legendAreas = [
  {
    id: "east-asia",
    label: "东亚",
    center: [123, 32],
    zoom: 3.15
  },
  {
    id: "north-america",
    label: "北美",
    center: [-91, 38],
    zoom: 3.15
  },
  {
    id: "africa",
    label: "非洲",
    center: [15, 8],
    zoom: 2.75
  },
  {
    id: "south-asia",
    label: "南亚",
    center: [80, 23],
    zoom: 3
  },
  {
    id: "southeast-asia",
    label: "东南亚",
    center: [110, 8],
    zoom: 3
  },
  {
    id: "middle-east",
    label: "西亚",
    center: [48, 31],
    zoom: 2.9
  },
  {
    id: "europe",
    label: "欧洲",
    center: [18, 49],
    zoom: 3.1
  },
  {
    id: "latin-america",
    label: "拉丁美洲",
    center: [-72, -8],
    zoom: 2.65
  },
  {
    id: "oceania",
    label: "大洋洲",
    center: [145, -24],
    zoom: 2.65
  }
];

export function getLegendCategory(id) {
  return legendCategories.find((category) => category.id === id);
}
