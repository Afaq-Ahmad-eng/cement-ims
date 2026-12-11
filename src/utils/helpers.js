export const stockStatus = (i) =>
  i.qty <= 0 ? "out" : i.qty <= i.reorder * 0.5 ? "critical" : i.qty <= i.reorder ? "low" : "ok";

export const STATUS_LABEL = { ok: "In Stock", low: "Low Stock", critical: "Critical", out: "Out of Stock" };

export const fmtNum = (n) => Number(n).toLocaleString("en-PK");

export const fmtPKR = (n) => {
  if (Math.abs(n) >= 1e9) return `PKR ${(n / 1e9).toFixed(2)} B`;
  if (Math.abs(n) >= 1e6) return `PKR ${(n / 1e6).toFixed(1)} M`;
  return `PKR ${fmtNum(Math.round(n))}`;
};

export const fmtDateTime = (iso) =>
  new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

// Current local time as value for <input type="datetime-local">-compatible ISO
export const nowISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

export const shiftForNow = () => {
  const h = new Date().getHours();
  return h >= 6 && h < 14 ? "Shift A" : h >= 14 && h < 22 ? "Shift B" : "Shift C";
};

export const nextId = (prefix, list) => `${prefix}-${1000 + list.length + 1}`;
