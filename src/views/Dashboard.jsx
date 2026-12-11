import { CATEGORIES } from "../mockData/inventory.js";
import { StatusBadge, TypeBadge } from "../components/Badge.jsx";
import { stockStatus, fmtNum, fmtPKR, fmtDateTime } from "../utils/helpers.js";

export default function Dashboard({ items, movements, prs, supplyOrders, buyerOrders, setPage, setTab }) {
  const low = items.filter((i) => stockStatus(i) !== "ok");
  const totalValue = items.reduce((s, i) => s + i.qty * i.value, 0);
  const tonnes = items.filter((i) => i.unit === "tonnes").reduce((s, i) => s + i.qty, 0);
  const pS = supplyOrders.filter((o) => o.status === "Pending");
  const pB = buyerOrders.filter((o) => o.status === "Pending");
  const receipts = pS.length;
  const dispatches = pB.length;
  const pending = [
    ...pS.map((o) => ({ ref: o.ref, type: "Receipt", item: o.item, qty: `${fmtNum(o.qty)} ${o.unit}`, eta: o.eta })),
    ...pB.map((o) => ({ ref: o.ref, type: "Dispatch", item: o.item, qty: `${fmtNum(o.qty)} ${o.unit}`, eta: o.date })),
  ];
  const openPRs = prs.filter((p) => p.status === "Open").length;

  const kpis = [
    { label: "Total SKUs", value: fmtNum(items.length), sub: `${new Set(items.map((i) => i.location)).size} storage locations` },
    { label: "Low-Stock Alerts", value: low.length, sub: `${low.filter((i) => ["critical", "out"].includes(stockStatus(i))).length} critical / out`, tone: low.length ? "warn" : "" },
    { label: "Pending Receipts / Dispatches", value: `${receipts} / ${dispatches}`, sub: `${openPRs} open purchase requests` },
    { label: "Inventory Value", value: fmtPKR(totalValue), sub: `${fmtNum(tonnes)} tonnes (bulk)` },
  ];

  const byCat = CATEGORIES.map((c) => {
    const rows = items.filter((i) => i.category === c);
    return { c, count: rows.length, value: rows.reduce((s, i) => s + i.qty * i.value, 0), low: rows.filter((i) => stockStatus(i) !== "ok").length };
  });
  const maxVal = Math.max(...byCat.map((b) => b.value), 1);

  return (
    <>
      <div className="kpis">
        {kpis.map((k) => (
          <div key={k.label} className={`card kpi ${k.tone || ""}`}>
            <span className="kpi-label">{k.label}</span>
            <span className="kpi-value">{k.value}</span>
            <span className="kpi-sub">{k.sub}</span>
          </div>
        ))}
      </div>

      <div className="grid2">
        <section className="card">
          <h3>Category Breakdown (by value)</h3>
          {byCat.map((b) => (
            <div key={b.c} className="bar-row">
              <div className="bar-head"><strong>{b.c}</strong><span>{b.count} SKUs · {fmtPKR(b.value)} · {b.low} alert{b.low !== 1 && "s"}</span></div>
              <div className="bar"><div style={{ width: `${(b.value / maxVal) * 100}%` }} /></div>
            </div>
          ))}
        </section>

        <section className="card">
          <h3>Pending Receipts & Dispatches</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Ref</th><th>Type</th><th>Item</th><th>ETA</th></tr></thead>
              <tbody>
                {pending.length === 0 && <tr><td colSpan="4" className="empty">Nothing pending.</td></tr>}
                {pending.map((o) => (
                  <tr key={o.ref}><td className="mono">{o.ref}</td><td>{o.type}</td><td>{o.item}<br /><small>{o.qty}</small></td><td>{o.eta}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div className="grid2">
        <section className="card">
          <div className="card-head"><h3>Items Needing Attention</h3><button className="link" onClick={() => setPage("supply")}>Reorder view →</button></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Item</th><th className="num">Qty</th><th>Status</th></tr></thead>
              <tbody>
                {low.length === 0 && <tr><td colSpan="3" className="empty">All stock above reorder levels.</td></tr>}
                {low.map((i) => (
                  <tr key={i.id}><td>{i.name}<br /><small>{i.location}</small></td><td className="num">{fmtNum(i.qty)} {i.unit}</td><td><StatusBadge status={stockStatus(i)} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h3>Recent Movements</h3><button className="link" onClick={() => setTab("movements")}>Full log →</button></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>When</th><th>Item</th><th>Type</th><th className="num">Δ Qty</th></tr></thead>
              <tbody>
                {movements.slice(0, 8).map((m) => (
                  <tr key={m.id}>
                    <td>{fmtDateTime(m.ts)}<br /><small>{m.shift}</small></td>
                    <td>{m.name}</td>
                    <td><TypeBadge type={m.type} /></td>
                    <td className={`num ${m.delta < 0 ? "neg" : "pos"}`}>{m.delta > 0 ? "+" : ""}{fmtNum(m.delta)} {m.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
