import { useState } from "react";
import { PLANTS, SHIFTS } from "../mockData/inventory.js";

export const NAV = [
  { id: "supply", label: "Supply Information", icon: "⇩" },
  { id: "buyers", label: "Buyer Information", icon: "⇧" },
  { id: "products", label: "Products Information", icon: "▣" },
  { id: "inventory", label: "Inventory Information", icon: "▦" },
];

export default function Layout({ page, setPage, search, onSearch, plant, setPlant, shift, setShift, onNewMovement, children }) {
  const [open, setOpen] = useState(false);
  const go = (id) => { setPage(id); setOpen(false); };

  return (
    <div className="app">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="logo">LC</div>
          <div><strong>LUCKY CEMENT</strong><small>Inventory Management</small></div>
        </div>
        <nav>
          {NAV.map((n) => (
            <button key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => go(n.id)}>
              <span className="nav-icon">{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <button className="btn primary wide" onClick={() => { onNewMovement(); setOpen(false); }}>＋ Record Movement</button>
        <div className="side-foot">Pezu Plant · Khyber Pakhtunkhwa<br />IMS v1.0 (demo data)</div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu" onClick={() => setOpen(true)} aria-label="Menu">☰</button>
          <div className="context">Lucky Cement — Inventory Management System</div>
          <input
            className="search"
            placeholder="Search SKU, item or location…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          <select value={plant} onChange={(e) => setPlant(e.target.value)} aria-label="Plant">
            {PLANTS.map((p) => <option key={p}>{p}</option>)}
          </select>
          <select value={shift} onChange={(e) => setShift(e.target.value)} aria-label="Shift">
            {SHIFTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
