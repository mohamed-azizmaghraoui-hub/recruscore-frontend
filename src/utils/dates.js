// Local calendar day as "YYYY-MM-DD", the format used by <input type="date">.
export const toDay = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};

// Both bounds are inclusive; an empty bound is ignored.
export const isInRange = (value, start, end) => {
  if (!start && !end) return true;
  const day = toDay(value);
  return Boolean(day) && (!start || day >= start) && (!end || day <= end);
};

export const formatDate = (value) =>
  toDay(value) ? new Date(value).toLocaleDateString() : "—";
