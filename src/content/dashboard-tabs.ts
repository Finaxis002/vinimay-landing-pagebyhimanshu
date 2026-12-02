export interface DashboardTab {
  id: string;
  tabLabel: string;
  screenTitle: string;
  heading: string;
  desc: string;
  ctaText: string;
  badgeText: string;
  iconName: string;
}

export const DASHBOARD_TABS: Record<string, DashboardTab> = {
  dashboard: {
    id: "dashboard",
    tabLabel: "Dashboard",
    screenTitle: "Main Business Dashboard",
    heading: "Live sales, purchases & cash flow at a glance.",
    desc: "Monitor daily revenue, operating spend, stock pulse, and quick invoice actions across your businesses in real time.",
    ctaText: "Explore Dashboard",
    badgeText: "Real-Time Overview & Cashflow",
    iconName: "layout-dashboard",
  },
  companies: {
    id: "companies",
    tabLabel: "Companies",
    screenTitle: "Multi-Company Registry",
    heading: "Manage all your business entities in one place.",
    desc: "Switch between multiple GSTINs, sole proprietorships, and branches from one login—each with separate billing and compliance.",
    ctaText: "Explore Companies",
    badgeText: "Multi-Entity Manager",
    iconName: "building-2",
  },
  invoice: {
    id: "invoice",
    tabLabel: "Invoice",
    screenTitle: "GST & Tax Invoice Preview",
    heading: "Create GST & Non-GST invoices in under 60 seconds.",
    desc: "Generate branded tax invoices with UPI payment QR codes, download print-ready PDFs, and share directly on WhatsApp.",
    ctaText: "Explore Invoicing",
    badgeText: "Tax & WhatsApp Invoicing Engine",
    iconName: "file-text",
  },
  trips: {
    id: "trips",
    tabLabel: "Trips",
    screenTitle: "Trips, Fleet & Logistics",
    heading: "Track trips, freight billing & fleet dispatch.",
    desc: "Manage LR/bilty records, vehicle & driver logs, route distances, advance payouts, and live trip status.",
    ctaText: "Explore Trips & Fleet",
    badgeText: "Fleet & Logistics Dispatch",
    iconName: "truck",
  },
  attendo: {
    id: "attendo",
    tabLabel: "Gym & Fitness",
    screenTitle: "Gym Attendance & Footfall",
    heading: "Smart attendance, member access & renewals.",
    desc: "Track hourly peak footfall, 4-digit member check-ins, staff shifts, and automatic membership expiry alerts.",
    ctaText: "Explore Gym & Fitness",
    badgeText: "Footfall & Member Engine",
    iconName: "users",
  },
  poss: {
    id: "poss",
    tabLabel: "Restaurant",
    screenTitle: "Restaurant & Cafe Menu",
    heading: "Fast Restaurant POS & live menu control.",
    desc: "Manage dish variants, kitchen station routing, automatic recipe stock deductions, and instant KOT billing.",
    ctaText: "Explore Restaurant POS",
    badgeText: "Menu & Kitchen Terminal",
    iconName: "utensils",
  },
  inventory: {
    id: "inventory",
    tabLabel: "Inventory",
    screenTitle: "Inventory & Warehousing",
    heading: "Real-time stock tracking and item catalogs.",
    desc: "Manage product lists, cost vs. selling prices, barcodes, batch tracking, and automatic stock updates.",
    ctaText: "Explore Inventory",
    badgeText: "Real-Time Stock & Batch Manager",
    iconName: "boxes",
  },
  properties: {
    id: "properties",
    tabLabel: "Properties",
    screenTitle: "Properties & Real Estate",
    heading: "Track units, bookings & recurring rent billing.",
    desc: "Manage real estate projects, carpet-area valuations, available vs. sold units, and automated lease invoicing.",
    ctaText: "Explore Properties",
    badgeText: "Lease, Rent & Valuation Manager",
    iconName: "building",
  },
  users: {
    id: "users",
    tabLabel: "Users",
    screenTitle: "User Accounts & Access Control",
    heading: "Team members, roles, and company assignments.",
    desc: "Secure login portals, multi-company user links, role-based access, and client invitations.",
    ctaText: "Explore User Management",
    badgeText: "Access & Team Control",
    iconName: "users",
  },
};
