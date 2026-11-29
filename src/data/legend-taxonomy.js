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
  }
];

export function getLegendCategory(id) {
  return legendCategories.find((category) => category.id === id);
}
