import { countTop, timelineData } from "../charts";
import { formatDate, isInRange, toDay } from "../dates";
import { toFormValues } from "../jobFields";

test("toDay uses the date input format and tolerates bad values", () => {
  expect(toDay(new Date(2025, 0, 5, 23, 59))).toBe("2025-01-05");
  expect(toDay("nope")).toBe("");
  expect(toDay(null)).toBe("");
  expect(formatDate(undefined)).toBe("—");
});

test("isInRange includes both bounds", () => {
  const date = new Date(2025, 4, 10, 18, 30);
  expect(isInRange(date, "2025-05-10", "2025-05-10")).toBe(true);
  expect(isInRange(date, "2025-05-11", "")).toBe(false);
  expect(isInRange(date, "", "2025-05-09")).toBe(false);
  expect(isInRange(null, "", "")).toBe(true);
  expect(isInRange(null, "2025-05-10", "")).toBe(false);
});

test("countTop merges case variants, skips missing values and sorts", () => {
  const items = ["IT", "N/A", " it ", "finance", null, "undefined"].map((v) => ({ v }));
  expect(countTop(items, (i) => i.v)).toEqual([["IT", 2], ["Finance", 1]]);
  expect(countTop(items, (i) => i.v, 1)).toHaveLength(1);
});

test("timelineData sorts days chronologically", () => {
  const items = [new Date(2025, 9, 2), new Date(2024, 11, 30), new Date(2025, 9, 2)];
  const { labels, datasets } = timelineData(items, (d) => d, "Offers");
  expect(labels).toEqual(["2024-12-30", "2025-10-02"]);
  expect(datasets[0].data).toEqual([1, 2]);
});

test("toFormValues fills every field with text", () => {
  const values = toFormValues({ job_title: "Dev", languages: ["French", "English"] });
  expect(values.languages).toBe("French, English");
  expect(values.salary).toBe("");
});
