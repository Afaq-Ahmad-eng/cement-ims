// Mock data modelled on a cement plant (Pezu, KP) + a regional dispatch depot.
export const CATEGORIES = ["Raw Materials", "Spare Parts", "Finished Goods"];
export const PLANTS = ["All Plants", "Pezu Plant", "Karachi Depot"];
export const SHIFTS = ["Shift A", "Shift B", "Shift C"];

export const LOCATIONS = [
  "Limestone Stockpile", "Clay Yard", "Gypsum Shed", "Coal Yard", "AFR Shed",
  "Kiln Store", "Mill Store", "Clinker Silo 1", "Cement Silo 2",
  "Packing Plant WH", "Dispatch WH", "Karachi Depot WH",
];

// id is unique per stock record; qty is in `unit`; value = PKR per unit
export const INITIAL_ITEMS = [
  { id: "RM-LS-001", code: "RM-LS-001", name: "Limestone (Crushed)", category: "Raw Materials", plant: "Pezu Plant", location: "Limestone Stockpile", qty: 48500, unit: "tonnes", reorder: 20000, value: 1100, vendor: "V-01" },
  { id: "RM-CL-002", code: "RM-CL-002", name: "Clay / Shale", category: "Raw Materials", plant: "Pezu Plant", location: "Clay Yard", qty: 4200, unit: "tonnes", reorder: 4000, value: 850, vendor: "V-01" },
  { id: "RM-GY-003", code: "RM-GY-003", name: "Gypsum", category: "Raw Materials", plant: "Pezu Plant", location: "Gypsum Shed", qty: 1100, unit: "tonnes", reorder: 2500, value: 7800, vendor: "V-02" },
  { id: "RM-IO-004", code: "RM-IO-004", name: "Iron Ore (Corrective)", category: "Raw Materials", plant: "Pezu Plant", location: "Clay Yard", qty: 900, unit: "tonnes", reorder: 600, value: 14500, vendor: "V-02" },
  { id: "RM-CO-005", code: "RM-CO-005", name: "Imported Coal (RB1)", category: "Raw Materials", plant: "Pezu Plant", location: "Coal Yard", qty: 9800, unit: "tonnes", reorder: 8000, value: 38500, vendor: "V-03" },
  { id: "RM-CO-006", code: "RM-CO-006", name: "Afghan Coal", category: "Raw Materials", plant: "Pezu Plant", location: "Coal Yard", qty: 1200, unit: "tonnes", reorder: 3000, value: 29000, vendor: "V-03" },
  { id: "RM-AF-007", code: "RM-AF-007", name: "Alternate Fuel — RDF", category: "Raw Materials", plant: "Pezu Plant", location: "AFR Shed", qty: 650, unit: "tonnes", reorder: 500, value: 9500, vendor: "V-04" },
  { id: "RM-AF-008", code: "RM-AF-008", name: "Alternate Fuel — Biomass Husk", category: "Raw Materials", plant: "Pezu Plant", location: "AFR Shed", qty: 0, unit: "tonnes", reorder: 300, value: 11000, vendor: "V-04" },
  { id: "SP-KL-101", code: "SP-KL-101", name: "Kiln Refractory Brick (Mg-Spinel)", category: "Spare Parts", plant: "Pezu Plant", location: "Kiln Store", qty: 3800, unit: "units", reorder: 2500, value: 6200, vendor: "V-05" },
  { id: "SP-KL-102", code: "SP-KL-102", name: "Kiln Tyre Retaining Block", category: "Spare Parts", plant: "Pezu Plant", location: "Kiln Store", qty: 3, unit: "units", reorder: 4, value: 385000, vendor: "V-06" },
  { id: "SP-ML-103", code: "SP-ML-103", name: "Mill Grinding Media (Ø60 mm)", category: "Spare Parts", plant: "Pezu Plant", location: "Mill Store", qty: 42, unit: "tonnes", reorder: 30, value: 410000, vendor: "V-06" },
  { id: "SP-ML-104", code: "SP-ML-104", name: "Vertical Mill Roller Tyre", category: "Spare Parts", plant: "Pezu Plant", location: "Mill Store", qty: 1, unit: "units", reorder: 2, value: 5200000, vendor: "V-06" },
  { id: "SP-FL-105", code: "SP-FL-105", name: "Bag Filter Sleeve (Fibreglass)", category: "Spare Parts", plant: "Pezu Plant", location: "Mill Store", qty: 210, unit: "units", reorder: 150, value: 8900, vendor: "V-05" },
  { id: "SP-GR-106", code: "SP-GR-106", name: "Gearbox Oil ISO VG 320", category: "Spare Parts", plant: "Pezu Plant", location: "Mill Store", qty: 6, unit: "drums", reorder: 10, value: 62000, vendor: "V-07" },
  { id: "FG-CK-201", code: "FG-CK-201", name: "Clinker (Bulk)", category: "Finished Goods", plant: "Pezu Plant", location: "Clinker Silo 1", qty: 72000, unit: "tonnes", reorder: 25000, value: 11800, vendor: "—" },
  { id: "FG-OPC-202", code: "FG-OPC-202", name: "OPC Cement (50 kg bags)", category: "Finished Goods", plant: "Pezu Plant", location: "Packing Plant WH", qty: 185000, unit: "bags", reorder: 60000, value: 1180, vendor: "—" },
  { id: "FG-SRC-203", code: "FG-SRC-203", name: "SRC Cement (50 kg bags)", category: "Finished Goods", plant: "Pezu Plant", location: "Dispatch WH", qty: 31000, unit: "bags", reorder: 40000, value: 1240, vendor: "—" },
  { id: "FG-BLK-204", code: "FG-BLK-204", name: "Bulk Cement (OPC)", category: "Finished Goods", plant: "Pezu Plant", location: "Cement Silo 2", qty: 14500, unit: "tonnes", reorder: 6000, value: 23400, vendor: "—" },
  { id: "FG-OPC-205", code: "FG-OPC-205", name: "OPC Cement (50 kg bags) — Depot", category: "Finished Goods", plant: "Karachi Depot", location: "Karachi Depot WH", qty: 9200, unit: "bags", reorder: 15000, value: 1210, vendor: "—" },
];

export const VENDORS = [
  { id: "V-01", name: "Pezu Quarry Contractors", supplies: "Limestone, Clay", contact: "Imran Khan", phone: "+92 969 000 101", leadDays: 3, rating: "A" },
  { id: "V-02", name: "Salt Range Minerals Co.", supplies: "Gypsum, Iron Ore", contact: "Tariq Mehmood", phone: "+92 321 000 202", leadDays: 7, rating: "A" },
  { id: "V-03", name: "Coal Logistics Pakistan", supplies: "Imported & Afghan Coal", contact: "Naveed Ahmed", phone: "+92 300 000 303", leadDays: 10, rating: "B" },
  { id: "V-04", name: "GreenFuel Resource Recovery", supplies: "RDF, Biomass", contact: "Sana Iqbal", phone: "+92 333 000 404", leadDays: 5, rating: "B" },
  { id: "V-05", name: "RefraTech Industrial", supplies: "Refractories, Filter Sleeves", contact: "Usman Ghani", phone: "+92 42 000 505", leadDays: 21, rating: "A" },
  { id: "V-06", name: "Heavy Mechanical Imports", supplies: "Mill & Kiln Parts, Media", contact: "Farhan Qureshi", phone: "+92 21 000 606", leadDays: 45, rating: "B" },
  { id: "V-07", name: "Lubrication Solutions Ltd", supplies: "Oils & Lubricants", contact: "Adeel Shah", phone: "+92 51 000 707", leadDays: 6, rating: "A" },
];

// Open GRNs / dispatch orders (feeds the "pending" KPIs)
export const PENDING_ORDERS = [
  { ref: "GRN-24-0912", type: "Receipt", item: "Imported Coal (RB1)", qty: "4,500 tonnes", eta: "Today" },
  { ref: "GRN-24-0913", type: "Receipt", item: "Gypsum", qty: "1,800 tonnes", eta: "Tomorrow" },
  { ref: "GRN-24-0914", type: "Receipt", item: "Kiln Tyre Retaining Block", qty: "2 units", eta: "In 5 days" },
  { ref: "DO-24-5521", type: "Dispatch", item: "OPC Cement (50 kg bags)", qty: "24,000 bags", eta: "Today" },
  { ref: "DO-24-5522", type: "Dispatch", item: "SRC Cement (50 kg bags)", qty: "12,000 bags", eta: "Today" },
];

export const INITIAL_MOVEMENTS = [
  { id: "M-1008", ts: "2024-06-14T06:10", shift: "Shift A", type: "Inbound", code: "RM-CO-005", name: "Imported Coal (RB1)", delta: 3200, unit: "tonnes", location: "Coal Yard", ref: "GRN-24-0905", operator: "OP-1142", note: "Truck convoy received" },
  { id: "M-1007", ts: "2024-06-14T09:35", shift: "Shift A", type: "Outbound", code: "FG-OPC-202", name: "OPC Cement (50 kg bags)", delta: -18000, unit: "bags", location: "Packing Plant WH", ref: "DO-24-5498", operator: "OP-2210", note: "Dispatch to Lahore" },
  { id: "M-1006", ts: "2024-06-14T15:20", shift: "Shift B", type: "Outbound", code: "RM-LS-001", name: "Limestone (Crushed)", delta: -6500, unit: "tonnes", location: "Limestone Stockpile", ref: "ISS-24-3301", operator: "OP-1187", note: "Issued to raw mill" },
  { id: "M-1005", ts: "2024-06-14T17:45", shift: "Shift B", type: "Adjustment", code: "SP-GR-106", name: "Gearbox Oil ISO VG 320", delta: -1, unit: "drums", location: "Mill Store", ref: "ADJ-24-0071", operator: "OP-3305", note: "Damaged drum written off" },
  { id: "M-1004", ts: "2024-06-14T22:30", shift: "Shift C", type: "Inbound", code: "FG-CK-201", name: "Clinker (Bulk)", delta: 2400, unit: "tonnes", location: "Clinker Silo 1", ref: "PRD-24-0614", operator: "OP-1101", note: "Kiln 2 production" },
  { id: "M-1003", ts: "2024-06-15T02:15", shift: "Shift C", type: "Outbound", code: "SP-FL-105", name: "Bag Filter Sleeve (Fibreglass)", delta: -40, unit: "units", location: "Mill Store", ref: "ISS-24-3305", operator: "OP-2250", note: "Cement mill 1 shutdown job" },
  { id: "M-1002", ts: "2024-06-15T07:05", shift: "Shift A", type: "Inbound", code: "RM-AF-007", name: "Alternate Fuel — RDF", delta: 180, unit: "tonnes", location: "AFR Shed", ref: "GRN-24-0908", operator: "OP-1142", note: "Municipal RDF batch" },
  { id: "M-1001", ts: "2024-06-15T10:40", shift: "Shift A", type: "Outbound", code: "FG-SRC-203", name: "SRC Cement (50 kg bags)", delta: -9000, unit: "bags", location: "Dispatch WH", ref: "DO-24-5510", operator: "OP-2210", note: "Dispatch to Peshawar" },
];

export const BUYERS = [
  { id: "B-01", name: "Al-Noor Building Materials", type: "Dealer", city: "Lahore", contact: "Hamid Raza", phone: "+92 300 111 0101", creditLimit: 25000000, outstanding: 14200000 },
  { id: "B-02", name: "Frontier Traders", type: "Distributor", city: "Peshawar", contact: "Gul Zaman", phone: "+92 91 111 0202", creditLimit: 40000000, outstanding: 41500000 },
  { id: "B-03", name: "Habib Ready-Mix", type: "Bulk / RMC", city: "Islamabad", contact: "Kamran Habib", phone: "+92 51 111 0303", creditLimit: 60000000, outstanding: 22800000 },
  { id: "B-04", name: "Frontier Works Motorway JV", type: "Govt. Contractor", city: "Mansehra", contact: "Maj. (R) Aslam", phone: "+92 997 111 0404", creditLimit: 90000000, outstanding: 51000000 },
  { id: "B-05", name: "Karachi Port Builders", type: "Depot Sale", city: "Karachi", contact: "Rizwan Ali", phone: "+92 21 111 0505", creditLimit: 20000000, outstanding: 6400000 },
  { id: "B-06", name: "Sarhad Construction Co.", type: "Dealer", city: "Kohat", contact: "Zahid Afridi", phone: "+92 922 111 0606", creditLimit: 15000000, outstanding: 3900000 },
  { id: "B-07", name: "Gulf Clinker Trading", type: "Export", city: "Karachi Port", contact: "Salman Dar", phone: "+92 21 111 0707", creditLimit: 120000000, outstanding: 35000000 },
];

// Open inbound orders from suppliers (GRN pending)
export const SUPPLY_ORDERS = [
  { ref: "GRN-24-0912", vendor: "V-03", itemId: "RM-CO-005", item: "Imported Coal (RB1)", qty: 4500, unit: "tonnes", eta: "Today", status: "Pending" },
  { ref: "GRN-24-0913", vendor: "V-02", itemId: "RM-GY-003", item: "Gypsum", qty: 1800, unit: "tonnes", eta: "Tomorrow", status: "Pending" },
  { ref: "GRN-24-0914", vendor: "V-06", itemId: "SP-KL-102", item: "Kiln Tyre Retaining Block", qty: 2, unit: "units", eta: "In 5 days", status: "Pending" },
  { ref: "GRN-24-0915", vendor: "V-04", itemId: "RM-AF-008", item: "Alternate Fuel — Biomass Husk", qty: 300, unit: "tonnes", eta: "In 2 days", status: "Pending" },
  { ref: "GRN-24-0916", vendor: "V-03", itemId: "RM-CO-006", item: "Afghan Coal", qty: 2500, unit: "tonnes", eta: "In 4 days", status: "Pending" },
];

// Open outbound orders from buyers (dispatch pending)
export const BUYER_ORDERS = [
  { ref: "DO-24-5521", buyer: "B-01", itemId: "FG-OPC-202", item: "OPC Cement (50 kg bags)", qty: 24000, unit: "bags", date: "Today", truck: "LEA-4412 (×12)", status: "Pending" },
  { ref: "DO-24-5522", buyer: "B-02", itemId: "FG-SRC-203", item: "SRC Cement (50 kg bags)", qty: 12000, unit: "bags", date: "Today", truck: "PSH-7781 (×6)", status: "Pending" },
  { ref: "DO-24-5523", buyer: "B-03", itemId: "FG-BLK-204", item: "Bulk Cement (OPC)", qty: 1500, unit: "tonnes", date: "Tomorrow", truck: "Bulker fleet (×30)", status: "Pending" },
  { ref: "DO-24-5524", buyer: "B-07", itemId: "FG-CK-201", item: "Clinker (Bulk)", qty: 5000, unit: "tonnes", date: "In 3 days", truck: "Rail rake KHI-09", status: "Pending" },
  { ref: "DO-24-5525", buyer: "B-05", itemId: "FG-OPC-205", item: "OPC Cement — Depot", qty: 6000, unit: "bags", date: "Tomorrow", truck: "KHI-2290 (×3)", status: "Pending" },
];

export const PRODUCT_SPECS = {
  "RM-LS-001": "CaCO₃ ≥ 78%, size ≤ 75 mm", "RM-CL-002": "SiO₂ 55–65%, moisture < 12%", "RM-GY-003": "CaSO₄·2H₂O ≥ 85%, set regulator",
  "RM-IO-004": "Fe₂O₃ ≥ 58%, corrective", "RM-CO-005": "GCV ≈ 6,000 kcal/kg, ash < 14%", "RM-CO-006": "GCV ≈ 5,600 kcal/kg, ash < 18%",
  "RM-AF-007": "GCV ≈ 3,500 kcal/kg, chlorine < 1%", "RM-AF-008": "GCV ≈ 3,200 kcal/kg, moisture < 15%",
  "SP-KL-101": "Basic brick, burning-zone grade", "SP-KL-102": "Forged steel, kiln support", "SP-ML-103": "High-chrome alloy, Ø60 mm",
  "SP-ML-104": "Alloy casting, VRM roller", "SP-FL-105": "Fibreglass, PTFE membrane", "SP-GR-106": "Synthetic gear oil, 208 L drum",
  "FG-CK-201": "C₃S ≥ 55%, free lime < 1.5%", "FG-OPC-202": "ASTM C150 Type I / PS-232, 50 kg", "FG-SRC-203": "ASTM C150 Type V, C₃A ≤ 5%, 50 kg",
  "FG-BLK-204": "OPC 43 Grade, silo-loaded bulk", "FG-OPC-205": "ASTM C150 Type I, 50 kg, depot stock",
};
