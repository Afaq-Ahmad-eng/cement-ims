import Dashboard from "./Dashboard.jsx";
import Ledger from "./Ledger.jsx";
import AuditLog from "./AuditLog.jsx";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "ledger", label: "Stock Ledger" },
  { id: "movements", label: "Movement Audit Log" },
];

export default function Inventory({ tab, setTab, onRecord, ...p }) {
  return (
    <>
      <div className="card-head">
        <h2 className="page-title">Inventory Information</h2>
        <button className="btn primary" onClick={onRecord}>＋ Stock In / Out / Transfer</button>
      </div>
      <div className="tabs">
        {TABS.map((t) => <button key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>
      {tab === "overview" && <Dashboard items={p.items} movements={p.movements} prs={p.prs} supplyOrders={p.supplyOrders} buyerOrders={p.buyerOrders} setPage={p.setPage} setTab={setTab} />}
      {tab === "ledger" && <Ledger items={p.items} search={p.search} setSearch={p.setSearch} onMove={p.onMove} />}
      {tab === "movements" && <AuditLog movements={p.movements} />}
    </>
  );
}
