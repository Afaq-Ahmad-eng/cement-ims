import { useState } from "react";
import Modal from "./Modal.jsx";
import { LOCATIONS, SHIFTS } from "../mockData/inventory.js";
import { fmtNum, nowISO } from "../utils/helpers.js";

const TABS = [
  { id: "in", label: "Stock In (GRN)", prefix: "GRN" },
  { id: "out", label: "Stock Out / Dispatch", prefix: "ISS" },
  { id: "transfer", label: "Transfer", prefix: "TRF" },
  { id: "adj", label: "Adjustment", prefix: "ADJ" },
];

export default function MovementModal({ items, presetItemId, preset = {}, defaultShift, onSubmit, onClose }) {
  const [f, setF] = useState({
    kind: preset.kind || "in",
    itemId: presetItemId || items[0].id,
    qty: preset.qty || "",
    toLocation: "",
    ref: preset.ref || "",
    operator: "",
    shift: defaultShift,
    ts: nowISO(),
    note: "",
  });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  const item = items.find((i) => i.id === f.itemId);
  const tab = TABS.find((t) => t.id === f.kind);

  const validate = () => {
    const e = {};
    const q = Number(f.qty);
    if (f.qty === "" || Number.isNaN(q)) e.qty = "Enter a quantity.";
    else if (f.kind === "adj") {
      if (q === 0) e.qty = "Adjustment cannot be zero.";
      else if (item.qty + q < 0) e.qty = `Would take stock below zero (on hand: ${fmtNum(item.qty)}).`;
    } else if (q <= 0) e.qty = "Quantity must be greater than zero.";
    else if ((f.kind === "out" || f.kind === "transfer") && q > item.qty) e.qty = `Insufficient stock (on hand: ${fmtNum(item.qty)} ${item.unit}).`;
    if (f.kind === "transfer") {
      if (!f.toLocation) e.toLocation = "Select a destination.";
      else if (f.toLocation === item.location) e.toLocation = "Destination must differ from source.";
    }
    if (!f.ref.trim()) e.ref = `Reference required (e.g. ${tab.prefix}-24-0001).`;
    if (!/^OP-\d{4}$/i.test(f.operator.trim())) e.operator = "Operator ID format: OP-1234.";
    if (!f.ts) e.ts = "Date/time required.";
    if (f.kind === "adj" && !f.note.trim()) e.note = "Reason is required for adjustments.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ ...f, qty: Number(f.qty), ref: f.ref.trim().toUpperCase(), operator: f.operator.trim().toUpperCase() });
    onClose();
  };

  const Err = ({ k }) => (errors[k] ? <span className="err">{errors[k]}</span> : null);

  return (
    <Modal title="Record Stock Movement" onClose={onClose}>
      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={`tab ${f.kind === t.id ? "active" : ""}`} onClick={() => { set("kind", t.id); setErrors({}); }}>
            {t.label}
          </button>
        ))}
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <label className="span2">Item / Stock Record
          <select value={f.itemId} onChange={(e) => set("itemId", e.target.value)}>
            {items.map((i) => <option key={i.id} value={i.id}>{i.code} — {i.name} @ {i.location}</option>)}
          </select>
          <small className="hint">On hand: {fmtNum(item.qty)} {item.unit} · Location: {item.location}</small>
        </label>

        <label>{f.kind === "adj" ? `Adjustment (+/−) in ${item.unit}` : `Quantity (${item.unit})`}
          <input type="number" step="any" value={f.qty} onChange={(e) => set("qty", e.target.value)} className={errors.qty ? "invalid" : ""} />
          <Err k="qty" />
        </label>

        {f.kind === "transfer" ? (
          <label>Destination Warehouse / Silo
            <select value={f.toLocation} onChange={(e) => set("toLocation", e.target.value)} className={errors.toLocation ? "invalid" : ""}>
              <option value="">Select…</option>
              {LOCATIONS.filter((l) => l !== item.location).map((l) => <option key={l}>{l}</option>)}
            </select>
            <Err k="toLocation" />
          </label>
        ) : (
          <label>Reference ({tab.prefix} / DO no.)
            <input value={f.ref} onChange={(e) => set("ref", e.target.value)} placeholder={`${tab.prefix}-24-0001`} className={errors.ref ? "invalid" : ""} />
            <Err k="ref" />
          </label>
        )}

        {f.kind === "transfer" && (
          <label>Reference ({tab.prefix})
            <input value={f.ref} onChange={(e) => set("ref", e.target.value)} placeholder="TRF-24-0001" className={errors.ref ? "invalid" : ""} />
            <Err k="ref" />
          </label>
        )}

        <label>Operator ID
          <input value={f.operator} onChange={(e) => set("operator", e.target.value)} placeholder="OP-1142" className={errors.operator ? "invalid" : ""} />
          <Err k="operator" />
        </label>
        <label>Shift
          <select value={f.shift} onChange={(e) => set("shift", e.target.value)}>{SHIFTS.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label>Date / Time
          <input type="datetime-local" value={f.ts} onChange={(e) => set("ts", e.target.value)} className={errors.ts ? "invalid" : ""} />
          <Err k="ts" />
        </label>
        <label className="span2">Remarks{f.kind === "adj" ? " (reason required)" : ""}
          <input value={f.note} onChange={(e) => set("note", e.target.value)} className={errors.note ? "invalid" : ""} />
          <Err k="note" />
        </label>

        <div className="form-actions span2">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">Post Movement</button>
        </div>
      </form>
    </Modal>
  );
}
