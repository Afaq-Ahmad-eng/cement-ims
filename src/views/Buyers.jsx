import { useMemo, useState } from "react";
import { BUYERS } from "../mockData/inventory.js";
import { fmtNum, fmtPKR } from "../utils/helpers.js";

export default function Buyers({ buyerOrders, items, onDispatch }) {
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");
  const buyer = (id) => BUYERS.find((b) => b.id === id);
  const types = [...new Set(BUYERS.map((b) => b.type))];

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return BUYERS.filter((b) => (type === "All" || b.type === type) && (!s || [b.name, b.city, b.contact].some((v) => v.toLowerCase().includes(s))));
  }, [q, type]);

  const pending = buyerOrders.filter((o) => o.status === "Pending");
  const outstanding = BUYERS.reduce((s, b) => s + b.outstanding, 0);
  const overLimit = BUYERS.filter((b) => b.outstanding > b.creditLimit).length;

  return (
    <>
      <h2 className="page-title">Buyer Information</h2>
      <div className="kpis">
        <div className="card kpi"><span className="kpi-label">Registered Buyers</span><span className="kpi-value">{BUYERS.length}</span><span className="kpi-sub">{types.length} buyer categories</span></div>
        <div className="card kpi"><span className="kpi-label">Pending Dispatch Orders</span><span className="kpi-value">{pending.length}</span><span className="kpi-sub">{buyerOrders.length - pending.length} dispatched</span></div>
        <div className="card kpi"><span className="kpi-label">Total Receivables</span><span className="kpi-value">{fmtPKR(outstanding)}</span><span className="kpi-sub">across all buyers</span></div>
        <div className={`card kpi ${overLimit ? "warn" : ""}`}><span className="kpi-label">Over Credit Limit</span><span className="kpi-value">{overLimit}</span><span className="kpi-sub">dispatch needs approval</span></div>
      </div>

      <section className="card">
        <h3>Dispatch Orders</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Order Ref</th><th>Buyer</th><th>Product</th><th className="num">Qty</th><th className="num">Available</th><th>Delivery</th><th>Vehicle</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {buyerOrders.map((o) => {
                const b = buyer(o.buyer);
                const stock = items.find((i) => i.id === o.itemId)?.qty ?? 0;
                const blocked = b.outstanding > b.creditLimit;
                return (
                  <tr key={o.ref}>
                    <td className="mono">{o.ref}</td><td>{b.name}<br /><small>{b.city}</small></td><td>{o.item}</td>
                    <td className="num">{fmtNum(o.qty)} {o.unit}</td>
                    <td className={`num ${stock < o.qty ? "neg" : ""}`}>{fmtNum(stock)}</td>
                    <td>{o.date}</td><td>{o.truck}</td>
                    <td><span className={`badge ${o.status === "Pending" ? "type-adjustment" : "badge-ok"}`}>{o.status}</span></td>
                    <td>{o.status !== "Pending" ? "—" : blocked ? <span className="badge badge-critical">Credit hold</span> : <button className="btn sm primary" onClick={() => onDispatch(o)}>Dispatch</button>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h3>Buyer Directory</h3>
        <div className="filters" style={{ marginBottom: 12 }}>
          <input placeholder="Search buyer, city, contact…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select value={type} onChange={(e) => setType(e.target.value)}><option value="All">All types</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Buyer</th><th>Type</th><th>City</th><th>Contact</th><th className="num">Credit Limit</th><th className="num">Outstanding</th><th>Utilisation</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan="8" className="empty">No buyers found.</td></tr>}
              {rows.map((b) => {
                const pct = (b.outstanding / b.creditLimit) * 100;
                return (
                  <tr key={b.id}>
                    <td className="mono">{b.id}</td><td><strong>{b.name}</strong></td><td>{b.type}</td><td>{b.city}</td>
                    <td>{b.contact}<br /><small>{b.phone}</small></td>
                    <td className="num">{fmtPKR(b.creditLimit)}</td><td className="num">{fmtPKR(b.outstanding)}</td>
                    <td style={{ minWidth: 120 }}><div className={`bar ${pct > 100 ? "over" : ""}`}><div style={{ width: `${Math.min(pct, 100)}%` }} /></div><small>{pct.toFixed(0)}%</small></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
