/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const SEED_USERS = [
  { id: "U001", name: "Austin Mabikao", email: "231fa03015@gmail.com", role: "OPERATOR", password: "demo1234" },
  { id: "U002", name: "Manager User", email: "manager@printverse.co.zw", role: "MANAGER", password: "manage1234" },
  { id: "U003", name: "Admin User", email: "admin@printverse.co.zw", role: "ADMIN", password: "admin1234" }
];

export const SEED_JOBS = [
  { id: "ORD-2026-882", client: "Tech Solutions Ltd", type: "3D PRINT", specs: "PLA PRO · 0.2MM · BLACK", status: "COMPLETED", assigned: "U001", created: "2026-03-01T09:42:00Z", due: "2026-03-02T17:00:00Z", progress: 100 },
  { id: "ORD-2026-881", client: "Creative Agency", type: "POSTER", specs: "A1 · SATIN · GLOSS", status: "ACTIVE", assigned: "U001", created: "2026-03-02T08:15:00Z", due: "2026-03-03T12:00:00Z", progress: 65 },
  { id: "ORD-2026-880", client: "Harare University", type: "DOCUMENT", specs: "A4 · 80GSM · BW · STAPLE", status: "QUEUED", assigned: "U002", created: "2026-03-02T10:30:00Z", due: "2026-03-04T09:00:00Z", progress: 0 },
  { id: "ORD-2026-879", client: "Zim Mining Corp", type: "BANNER", specs: "3M X 1M · VINYL · OUTDOOR", status: "ACTIVE", assigned: "U001", created: "2026-03-02T11:00:00Z", due: "2026-03-05T17:00:00Z", progress: 30 },
  { id: "ORD-2026-878", client: "Local Bakery", type: "GIFT CARD", specs: "STANDARD · 350GSM · MATTE", status: "COMPLETED", assigned: "U001", created: "2026-02-28T14:20:00Z", due: "2026-03-01T12:00:00Z", progress: 100 },
  { id: "ORD-2026-877", client: "Architecture Studio", type: "PLOT", specs: "A0 · BW · 5 COPIES", status: "FAILED", assigned: "U002", created: "2026-03-01T16:45:00Z", due: "2026-03-02T10:00:00Z", progress: 40 },
  { id: "ORD-2026-876", client: "Events Co", type: "POSTER", specs: "A2 · GLOSS · 50 COPIES", status: "QUEUED", assigned: "U001", created: "2026-03-02T13:10:00Z", due: "2026-03-04T17:00:00Z", progress: 0 },
  { id: "ORD-2026-875", client: "Personal Project", type: "3D PRINT", specs: "RESIN · 0.05MM · CLEAR", status: "ACTIVE", assigned: "U001", created: "2026-03-02T14:00:00Z", due: "2026-03-06T12:00:00Z", progress: 15 },
];

export const SEED_INVENTORY = [
  { id: "INV-001", name: "PLA Filament 1.75mm White", sku: "PLA-175-WHT", category: "FILAMENTS", stock: 12, unit: "kg", threshold: 5, status: "IN STOCK" },
  { id: "INV-002", name: "Resin 500ml UV Clear", sku: "RES-UV-CLR", category: "FILAMENTS", stock: 2, unit: "litres", threshold: 4, status: "LOW STOCK" },
  { id: "INV-003", name: "A4 80gsm White (Ream)", sku: "PAP-A4-80W", category: "PAPER", stock: 150, unit: "reams", threshold: 20, status: "IN STOCK" },
  { id: "INV-004", name: "HP 651A Cyan Cartridge", sku: "INK-HP-CYN", category: "INK & TONER", stock: 0, unit: "units", threshold: 2, status: "OUT OF STOCK" },
  { id: "INV-005", name: "3M Vinyl Roll 1.52m", sku: "VIN-3M-152", category: "VINYL & MEDIA", stock: 5, unit: "rolls", threshold: 2, status: "IN STOCK" },
  { id: "INV-006", name: "Bubble Wrap Roll", sku: "PKG-BBL-WRP", category: "PACKAGING", stock: 8, unit: "rolls", threshold: 3, status: "IN STOCK" },
];

export const SEED_ANALYTICS = {
  dailyJobs: [
    { date: "2026-02-24", count: 8 },
    { date: "2026-02-25", count: 12 },
    { date: "2026-02-26", count: 10 },
    { date: "2026-02-27", count: 15 },
    { date: "2026-02-28", count: 9 },
    { date: "2026-03-01", count: 14 },
    { date: "2026-03-02", count: 18 },
  ],
  revenueByService: [
    { name: "3D PRINT", value: 4500 },
    { name: "DOCUMENT", value: 3000 },
    { name: "POSTER", value: 2500 },
    { name: "BANNER", value: 1800 },
    { name: "PLOT", value: 1200 },
    { name: "GIFT CARD", value: 800 },
  ],
  operatorPerformance: [
    { name: "Austin Mabikao", completed: 148, turnaround: "4.2h", failure: "1.2%" },
    { name: "Manager User", completed: 42, turnaround: "3.8h", failure: "0.8%" },
    { name: "Admin User", completed: 12, turnaround: "5.1h", failure: "2.5%" },
  ]
};
