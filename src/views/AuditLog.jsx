import { useMemo, useState } from "react";
import { SHIFTS } from "../mockData/inventory.js";
import { TypeBadge } from "../components/Badge.jsx";
import { fmtDateTime, fmtNum } from "../utils/helpers.js";

export default function AuditLog({ movements }) {
  const [type, setType] = useState("All");
  const [shift, setShift] = useState("All");
  const [q, setQ] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return movements.filter((m) => {
      const day = m.ts.slice(0, 10);
      return (type === "All" || m.type === type) &&
        (shift === "All" || m.shift === shift) &&
        (!from || day >= from) && (!to || day <= to) &&
        (!s || [m.code, m.name, m.ref, m.operator, m.location].some((v) => v.toLowerCase().includes(s)));
    });
  }, [movements, type, shift, q, from, to]);

  return (
    <>
      <div className="card filters">
        <input placeholder="Search SKU, ref, operator…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="All">All types</option><option>Inbound</option><option>Outbound</option><option>Adjustment</option>
        </select>
        <select value={shift} onChange={(e) => setShift(e.target.value)}>
          <option value="All">All shifts</option>{SHIFTS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <label className="inline">From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label className="inline">To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        <button className="btn" onClick={() => { setType("All"); setShift("All"); setQ(""); setFrom(""); setTo(""); }}>Reset</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date / Time</th><th>Shift</th><th>Type</th><th>SKU</th><th>Item</th><th>Location</th><th className="num">Δ Qty</th><th>Reference</th><th>Operator</th><th>Remarks</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan="10" className="empty">No movements match the filters.</td></tr>}
              {rows.map((m) => (
                <tr key={m.id}>
                  <td>{fmtDateTime(m.ts)}</td>
                  <td>{m.shift}</td>
                  <td><TypeBadge type={m.type} /></td>
                  <td className="mono">{m.code}</td>
                  <td>{m.name}</td>
                  <td>{m.location}</td>
                  <td className={`num ${m.delta < 0 ? "neg" : "pos"}`}><strong>{m.delta > 0 ? "+" : ""}{fmtNum(m.delta)}</strong> {m.unit}</td>
                  <td className="mono">{m.ref}</td>
                  <td className="mono">{m.operator}</td>
                  <td>{m.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-foot">{rows.length} of {movements.length} transactions</div>
      </div>
    </>
  );
}
