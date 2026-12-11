import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCT_SPECS, VENDORS } from "../mockData/inventory.js";
import { StatusBadge } from "../components/Badge.jsx";
import { stockStatus, fmtNum, fmtPKR } from "../utils/helpers.js";

const RANK = { out: 3, critical: 2, low: 1, ok: 0 };

export default function Products({ items }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const products = useMemo(() => {
    const map = {};
    items.forEach((i) => {
      const p = (map[i.code] ||= { code: i.code, name: i.name, category: i.category, unit: i.unit, price: i.value, vendor: i.vendor, total: 0, reorder: 0, locs: [], worst: "ok" });
      p.total += i.qty;
      p.reorder += i.reorder;
      p.locs.push(`${i.location}: ${fmtNum(i.qty)}`);
      const s = stockStatus(i);
      if (RANK[s] > RANK[p.worst]) p.worst = s;
    });
    return Object.values(map);
  }, [items]);

  const rows = products.filter((p) => {
    const s = q.trim().toLowerCase();
    return (cat === "All" || p.category === cat) && (!s || p.code.toLowerCase().includes(s) || p.name.toLowerCase().includes(s));
  });

  return (
    <>
      <h2 className="page-title">Products Information</h2>
      <div className="card filters">
        <input placeholder="Search product code or name…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)}><option value="All">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Product</th><th>Category</th><th>Specification</th><th>UoM</th><th className="num">Unit Cost / Price</th><th className="num">Total On Hand</th><th>Stored At</th><th>Preferred Vendor</th><th>Status</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan="10" className="empty">No products found.</td></tr>}
              {rows.map((p) => (
                <tr key={p.code}>
                  <td className="mono">{p.code}</td><td><strong>{p.name}</strong></td><td>{p.category}</td>
                  <td>{PRODUCT_SPECS[p.code] || "—"}</td><td>{p.unit}</td>
                  <td className="num">{fmtPKR(p.price)}</td>
                  <td className="num"><strong>{fmtNum(p.total)}</strong><br /><small>Reorder: {fmtNum(p.reorder)}</small></td>
                  <td>{p.locs.map((l) => <div key={l}><small>{l}</small></div>)}</td>
                  <td>{VENDORS.find((v) => v.id === p.vendor)?.name || "In-house"}</td>
                  <td><StatusBadge status={p.worst} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-foot">{rows.length} of {products.length} products</div>
      </div>
    </>
  );
}
