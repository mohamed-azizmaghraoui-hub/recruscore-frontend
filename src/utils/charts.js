import { toDay } from "./dates";

const SERIES = "#8a1c4f";
const GRID = "#e7e2ea";
const EMPTY_VALUES = ["", "n/a", "undefined", "null", "unknown", "not available"];

// "  TUNISIA" and "tunisia" are the same category.
export const normalize = (value) => {
  const text = String(value ?? "").trim().toLowerCase();
  if (EMPTY_VALUES.includes(text)) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// "IT" keeps its capitals while "finance" becomes "Finance".
const displayLabel = (value) => {
  const text = String(value).trim();
  return text === text.toLowerCase() ? normalize(text) : text;
};

// Most frequent values first, ignoring missing ones: [["France", 12], ...]
export const countTop = (items, getValue, limit = 8) => {
  const counts = new Map();
  items.forEach((item) => {
    const key = normalize(getValue(item));
    if (!key) return;
    const entry = counts.get(key) || [displayLabel(getValue(item)), 0];
    entry[1] += 1;
    counts.set(key, entry);
  });
  return [...counts.values()].sort((a, b) => b[1] - a[1]).slice(0, limit);
};

export const categoryData = (entries, label) => ({
  labels: entries.map(([key]) => key),
  datasets: [
    {
      label,
      data: entries.map(([, count]) => count),
      backgroundColor: SERIES,
      borderRadius: 4,
      maxBarThickness: 22,
    },
  ],
});

export const timelineData = (items, getDate, label) => {
  const counts = new Map();
  items.forEach((item) => {
    const day = toDay(getDate(item));
    if (day) counts.set(day, (counts.get(day) || 0) + 1);
  });
  const labels = [...counts.keys()].sort();
  return {
    labels,
    datasets: [
      {
        label,
        data: labels.map((day) => counts.get(day)),
        borderColor: SERIES,
        backgroundColor: SERIES,
        borderWidth: 2,
        pointRadius: labels.length > 40 ? 0 : 4,
        pointHoverRadius: 6,
      },
    ],
  };
};

const countAxis = { beginAtZero: true, ticks: { precision: 0 }, grid: { color: GRID }, border: { display: false } };
const nameAxis = { grid: { display: false } };

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
};

export const chartOptions = {
  // Horizontal bars leave room for long names and are easy to compare.
  bar: { ...baseOptions, indexAxis: "y", scales: { x: countAxis, y: nameAxis } },
  line: {
    ...baseOptions,
    interaction: { mode: "index", intersect: false },
    scales: { x: { ...nameAxis, ticks: { maxTicksLimit: 6, maxRotation: 0 } }, y: countAxis },
  },
};
