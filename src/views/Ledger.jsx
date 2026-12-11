import { useMemo, useState } from "react";
import { CATEGORIES, LOCATIONS } from "../mockData/inventory.js";
import { StatusBadge } from "../components/Badge.jsx";
import { stockStatus, STATUS_LABEL, fmtNum } from "../utils/helpers.js";

export default function Ledger({ items, search, setSearch, onMove }) {
  const [cat, setCat] = useState("All");
  const [loc, setLoc] = useState("All");
  const [st, setSt] = useState("All");

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((i) =>
      (cat === "All" || i.category === cat) &&
      (loc === "All" || i.location === loc) &&
      (st === "All" || stockStatus(i) === st) &&
      (!q || [i.code, i.name, i.location].some((v) => v.toLowerCase().includes(q)))
    );
  }, [items, search, cat, loc, st]);

  return (
    <>
      <div className="card filters">
        <input placeholder="Search code, item, location…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)}><option value="All">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <select value={loc} onChange={(e) => setLoc(e.target.value)}><option value="All">All locations</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}</select>
        <select value={st} onChange={(e) => setSt(e.target.value)}><option value="All">All statuses</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <button className="btn" onClick={() => { setSearch(""); setCat("All"); setLoc("All"); setSt("All"); }}>Reset</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>SKU</th><th>Item</th><th>Category</th><th>Location</th><th className="num">Qty</th><th>Unit</th><th className="num">Reorder Lvl</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan="9" className="empty">No items match the current filters.</td></tr>}
              {rows.map((i) => (
                <tr key={i.id}>
                  <td className="mono">{i.code}</td>
                  <td><strong>{i.name}</strong></td>
                  <td>{i.category}</td>
                  <td>{i.location}</td>
                  <td className="num"><strong>{fmtNum(i.qty)}</strong></td>
                  <td>{i.unit}</td>
                  <td className="num">{fmtNum(i.reorder)}</td>
                  <td><StatusBadge status={stockStatus(i)} /></td>
                  <td><button className="btn sm" onClick={() => onMove(i.id)}>Move</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-foot">{rows.length} of {items.length} stock records</div>
      </div>
    </>
  );
}
