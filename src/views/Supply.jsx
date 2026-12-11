import { VENDORS } from "../mockData/inventory.js";
import { StatusBadge } from "../components/Badge.jsx";
import { stockStatus, fmtNum, fmtPKR } from "../utils/helpers.js";

export default function Supply({ items, prs, onCreatePR, supplyOrders, onReceive }) {
  const below = items.filter((i) => stockStatus(i) !== "ok");
  const vendor = (id) => VENDORS.find((v) => v.id === id);
  const suggest = (i) => Math.max(Math.ceil(i.reorder * 2 - i.qty), 1);
  const openFor = (i) => prs.find((p) => p.itemId === i.id && p.status === "Open");

  return (
    <>
      <h2 className="page-title">Supply Information</h2>
      <section className="card">
        <h3>Incoming Orders — Pending Receipts (GRN)</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>GRN Ref</th><th>Vendor</th><th>Item</th><th className="num">Qty</th><th>ETA</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {supplyOrders.map((o) => (
                <tr key={o.ref}>
                  <td className="mono">{o.ref}</td><td>{vendor(o.vendor)?.name}</td><td>{o.item}</td>
                  <td className="num">{fmtNum(o.qty)} {o.unit}</td><td>{o.eta}</td>
                  <td><span className={`badge ${o.status === "Pending" ? "type-adjustment" : "badge-ok"}`}>{o.status}</span></td>
                  <td>{o.status === "Pending" ? <button className="btn sm primary" onClick={() => onReceive(o)}>Receive stock</button> : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="card">
        <h3>Items Below Reorder Level ({below.length})</h3>
        <div className="table-wrap">
          <table>
            <thead><tr><th>SKU</th><th>Item</th><th className="num">On Hand</th><th className="num">Reorder Lvl</th><th className="num">Suggested Qty</th><th>Vendor</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {below.length === 0 && <tr><td colSpan="8" className="empty">Nothing below reorder level.</td></tr>}
              {below.map((i) => {
                const pr = openFor(i);
                const v = vendor(i.vendor);
                return (
                  <tr key={i.id}>
                    <td className="mono">{i.code}</td>
                    <td>{i.name}<br /><small>{i.location}</small></td>
                    <td className="num">{fmtNum(i.qty)} {i.unit}</td>
                    <td className="num">{fmtNum(i.reorder)}</td>
                    <td className="num">{fmtNum(suggest(i))} {i.unit}</td>
                    <td>{v ? v.name : <em>Internal production</em>}</td>
                    <td><StatusBadge status={stockStatus(i)} /></td>
                    <td>{pr ? <span className="badge type-adjustment">{pr.id} raised</span> : <button className="btn sm primary" onClick={() => onCreatePR(i, suggest(i))}>Create Purchase Request</button>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid2">
        <section className="card">
          <h3>Purchase Requests ({prs.length})</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>PR No.</th><th>Item</th><th className="num">Qty</th><th>Vendor</th><th className="num">Est. Value</th><th>Status</th></tr></thead>
              <tbody>
                {prs.length === 0 && <tr><td colSpan="6" className="empty">No purchase requests yet.</td></tr>}
                {prs.map((p) => (
                  <tr key={p.id}><td className="mono">{p.id}</td><td>{p.name}</td><td className="num">{fmtNum(p.qty)} {p.unit}</td><td>{p.vendorName}</td><td className="num">{fmtPKR(p.est)}</td><td>{p.status}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <h3>Approved Vendor Reference</h3>
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Vendor</th><th>Supplies</th><th>Contact</th><th className="num">Lead (days)</th><th>Rating</th></tr></thead>
              <tbody>
                {VENDORS.map((v) => (
                  <tr key={v.id}><td className="mono">{v.id}</td><td><strong>{v.name}</strong></td><td>{v.supplies}</td><td>{v.contact}<br /><small>{v.phone}</small></td><td className="num">{v.leadDays}</td><td>{v.rating}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
