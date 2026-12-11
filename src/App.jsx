import { useReducer, useState, useMemo } from "react";
import Layout from "./components/Layout.jsx";
import MovementModal from "./components/MovementModal.jsx";
import Supply from "./views/Supply.jsx";
import Buyers from "./views/Buyers.jsx";
import Products from "./views/Products.jsx";
import Inventory from "./views/Inventory.jsx";
import { INITIAL_ITEMS, INITIAL_MOVEMENTS, SUPPLY_ORDERS, BUYER_ORDERS, VENDORS } from "./mockData/inventory.js";
import { shiftForNow } from "./utils/helpers.js";

const initial = { items: INITIAL_ITEMS, movements: [...INITIAL_MOVEMENTS].reverse(), prs: [], supplyOrders: SUPPLY_ORDERS, buyerOrders: BUYER_ORDERS };

function reducer(state, action) {
  switch (action.type) {
    case "MOVE": {
      const p = action.payload;
      const src = state.items.find((i) => i.id === p.itemId);
      const base = { ts: p.ts, shift: p.shift, code: src.code, name: src.name, unit: src.unit, ref: p.ref, operator: p.operator };
      const n = state.movements.length;
      let items = state.items;
      let moves = [];

      if (p.kind === "in" || p.kind === "out" || p.kind === "adj") {
        const delta = p.kind === "out" ? -p.qty : p.qty;
        items = items.map((i) => (i.id === src.id ? { ...i, qty: i.qty + delta } : i));
        const type = p.kind === "in" ? "Inbound" : p.kind === "out" ? "Outbound" : "Adjustment";
        moves = [{ ...base, id: `M-${1001 + n}`, type, delta, location: src.location, note: p.note }];
      } else {
        const existing = items.find((i) => i.code === src.code && i.location === p.toLocation);
        items = items.map((i) => (i.id === src.id ? { ...i, qty: i.qty - p.qty } : i));
        items = existing
          ? items.map((i) => (i.id === existing.id ? { ...i, qty: i.qty + p.qty } : i))
          : [...items, { ...src, id: `${src.code}@${p.toLocation}`, location: p.toLocation, qty: p.qty }];
        const note = p.note || "Inter-location transfer";
        moves = [
          { ...base, id: `M-${1001 + n}`, type: "Outbound", delta: -p.qty, location: src.location, note: `${note} → ${p.toLocation}` },
          { ...base, id: `M-${1002 + n}`, type: "Inbound", delta: p.qty, location: p.toLocation, note: `${note} ← ${src.location}` },
        ];
      }
      const movements = [...moves.reverse(), ...state.movements].sort((a, b) => b.ts.localeCompare(a.ts));
      // Close linked supply / buyer order, if the movement came from one
      const supplyOrders = state.supplyOrders.map((o) => (o.ref === p.orderRef ? { ...o, status: "Received" } : o));
      const buyerOrders = state.buyerOrders.map((o) => (o.ref === p.orderRef ? { ...o, status: "Dispatched" } : o));
      return { ...state, items, movements, supplyOrders, buyerOrders };
    }
    case "CREATE_PR": {
      const { item, qty } = action.payload;
      const v = VENDORS.find((x) => x.id === item.vendor);
      const pr = {
        id: `PR-24-${String(state.prs.length + 1).padStart(4, "0")}`,
        itemId: item.id, name: item.name, qty, unit: item.unit,
        vendorName: v ? v.name : "TBD", est: qty * item.value, status: "Open",
      };
      return { ...state, prs: [pr, ...state.prs] };
    }
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initial);
  const [page, setPage] = useState("inventory");
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [plant, setPlant] = useState("All Plants");
  const [shift, setShift] = useState(shiftForNow());
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");

  const items = useMemo(() => (plant === "All Plants" ? state.items : state.items.filter((i) => i.plant === plant)), [state.items, plant]);
  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
  const onSearch = (v) => { setSearch(v); setPage("inventory"); setTab("ledger"); };

  const views = {
    supply: <Supply items={items} prs={state.prs} supplyOrders={state.supplyOrders}
      onCreatePR={(item, qty) => { dispatch({ type: "CREATE_PR", payload: { item, qty } }); flash(`Purchase request created for ${item.name}`); }}
      onReceive={(o) => setModal({ itemId: o.itemId, kind: "in", ref: o.ref, qty: o.qty, orderRef: o.ref })} />,
    buyers: <Buyers buyerOrders={state.buyerOrders} items={state.items}
      onDispatch={(o) => setModal({ itemId: o.itemId, kind: "out", ref: o.ref, qty: o.qty, orderRef: o.ref })} />,
    products: <Products items={items} />,
    inventory: <Inventory tab={tab} setTab={setTab} items={items} movements={state.movements} prs={state.prs}
      supplyOrders={state.supplyOrders} buyerOrders={state.buyerOrders} setPage={setPage}
      search={search} setSearch={setSearch} onMove={(id) => setModal({ itemId: id })} onRecord={() => setModal({})} />,
  };

  return (
    <Layout page={page} setPage={setPage} search={search} onSearch={onSearch} plant={plant} setPlant={setPlant} shift={shift} setShift={setShift}
      onNewMovement={() => setModal({})}>
      {views[page]}
      {modal && (
        <MovementModal items={state.items} presetItemId={modal.itemId} preset={modal} defaultShift={shift} onClose={() => setModal(null)}
          onSubmit={(payload) => { dispatch({ type: "MOVE", payload: { ...payload, orderRef: modal.orderRef } }); flash("Movement posted and records updated"); }} />
      )}
      {toast && <div className="toast">{toast}</div>}
    </Layout>
  );
}
