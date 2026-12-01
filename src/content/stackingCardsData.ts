import { StackingCardItem } from "@/components/common/StackingCardsSection";

export const GST_STACKING_CARDS: StackingCardItem[] = [
  {
    id: "gst-1",
    stepNumber: "01",
    badge: "TAX ENGINE",
    title: "Automated GST Invoices, Rule 46 Compliant",
    description:
      "Create GST invoices in seconds. The right CGST, SGST, or IGST is applied from the buyer's state, with HSN/SAC validation and A4 or thermal printing.",
    bullets: [
      "Covers all mandatory Rule 46 requirements",
      "Auto-applies 0%, 5%, 12%, 18%, 28% slabs plus cess",
    ],
    ctaText: "Create GST Invoice",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Tax Calculation Accuracy", value: "100%" },
    gradientAccent: "bg-purple-600",
    imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "gst-2",
    stepNumber: "02",
    badge: "E-INVOICING",
    title: "Instant E-Invoicing with Signed QR Codes",
    description:
      "Connect to the IRP and generate IRNs and digitally signed QR codes without manual data entry.",
    bullets: [
      "IRN generation in under 3 seconds with signed QR on the PDF",
      "Auto e-way bill for consignments above ₹50,000",
    ],
    ctaText: "Generate E-Invoice",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "IRN Generation Speed", value: "< 3s" },
    gradientAccent: "bg-indigo-600",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85",
  },
  // {
  //   id: "gst-3",
  //   stepNumber: "03",
  //   badge: "FASTER RECEIVABLES",
  //   title: "WhatsApp Invoicing with Dynamic UPI QR",
  //   description:
  //     "Send invoices straight to your client's WhatsApp with a UPI QR that locks the exact amount, for faster, friction-free payment.",
  //   bullets: [
  //     "Sends via WhatsApp Cloud API with delivery receipts",
  //     "Invoices auto-mark as paid and update the ledger",
  //   ],
  //   ctaText: "Explore WhatsApp Billing",
  //   ctaHref: "https://vinimay.sharda.co.in/client-signup",
  //   statBadge: { label: "Faster Collections", value: "40%" },
  //   gradientAccent: "bg-emerald-600",
  //   imageUrl: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1200&auto=format&fit=crop&q=85",
  // },
];

export const INVENTORY_STACKING_CARDS: StackingCardItem[] = [
  {
    id: "inv-1",
    stepNumber: "01",
    badge: "MULTI-GODOWN",
    title: "Real-Time Stock Sync Across Warehouses",
    description:
      "Track stock across godowns, stores, and transit from one dashboard. Every purchase, transfer, and sale updates counts instantly.",
    bullets: [
      "Delivery challans for inter-branch and godown transfers",
      "Minimum stock alerts with FIFO and weighted-average valuation",
    ],
    ctaText: "Manage Godowns",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Stock Visibility", value: "Real-Time" },
    gradientAccent: "bg-purple-600",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "inv-2",
    stepNumber: "02",
    badge: "BATCH & EXPIRY",
    title: "Batch, Lot & Expiry Control",
    description:
      "Avoid spoiled goods and dead stock with batch-wise expiry tracking, FEFO dispensing, and lot-level traceability.",
    bullets: [
      "Warnings when billing items near or past expiry",
      "Serial number tracking for electronics and warranties",
    ],
    ctaText: "Track Stock Batches",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Spoilage Reduction", value: "92%" },
    gradientAccent: "bg-blue-600",
    imageUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "inv-3",
    stepNumber: "03",
    badge: "AUTO REORDER",
    title: "Safety Stock & Low-Stock Alerts",
    description:
      "Set reorder points from daily sales velocity and turn low-stock alerts into Purchase Orders in one click.",
    bullets: [
      "Reorder points factor in supplier lead times",
      "Dead stock alerts for slow-moving inventory",
    ],
    ctaText: "Set Safety Stock",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Stockout Prevention", value: "99.4%" },
    gradientAccent: "bg-amber-600",
    imageUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&auto=format&fit=crop&q=85",
  },
];

export const POS_STACKING_CARDS: StackingCardItem[] = [
  {
    id: "pos-1",
    stepNumber: "01",
    badge: "FAST CHECKOUT",
    title: "Shortcode & Touchscreen Billing",
    description:
      "Clear rush-hour queues. Punch items with shortcodes (e.g. '3*bn' for 3 Butter Naan) or tap visual category tiles.",
    bullets: [
      "Keyboard shortcodes with auto-complete matching",
      "Simultaneous dispatch to Kitchen Display (KOT) and billing",
    ],
    ctaText: "Try POS Billing",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Checkout Velocity", value: "0.08s" },
    gradientAccent: "bg-purple-600",
    imageUrl: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "pos-2",
    stepNumber: "02",
    badge: "SPLIT PAYMENTS",
    title: "Split Payments & Dynamic UPI QR",
    description:
      "Let guests split a bill across Cash, UPI, Cards, and Customer Khata without calculation errors or shift-end imbalances.",
    bullets: [
      "Live split allocation with exact-match verification",
      "Khata settlement and built-in change calculator",
    ],
    ctaText: "Explore Split Tender",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Math Discrepancy", value: "₹0.00" },
    gradientAccent: "bg-indigo-600",
    imageUrl: "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "pos-3",
    stepNumber: "03",
    badge: "OFFLINE READY",
    title: "Offline Billing with Auto Cloud Sync",
    description:
      "Keep billing even when the internet drops. Invoices save locally and sync to the cloud once you're back online.",
    bullets: [
      "No data loss during internet blackouts",
      "2-inch and 3-inch ESC/POS printing with X and Z reports",
    ],
    ctaText: "Experience Offline POS",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Uptime Reliability", value: "100%" },
    gradientAccent: "bg-cyan-600",
    imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&auto=format&fit=crop&q=85",
  },
];

export const CUSTOMER_STACKING_CARDS: StackingCardItem[] = [
  {
    id: "cust-1",
    stepNumber: "01",
    badge: "CUSTOMER 360°",
    title: "Customer CRM with GSTIN Verification",
    description:
      "Keep every customer in one verified directory with GSTINs, delivery addresses, credit terms, and purchase history.",
    bullets: [
      "Auto-fills trade name and address from GSTIN lookup",
      "Custom credit terms (Due on Receipt, Net 15/30/60)",
    ],
    ctaText: "Explore Customer Directory",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Profile Verification", value: "Instant" },
    gradientAccent: "bg-purple-600",
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "cust-2",
    stepNumber: "02",
    badge: "KHATA & RECEIVABLES",
    title: "Live Ledgers & Aging Receivables",
    description:
      "Track every rupee of udhaar. Unpaid balances are grouped into age brackets (0-30, 31-60, 60+ days) so you know where your money is.",
    bullets: [
      "Running balance updates on every invoice or payment",
      "One-click 'Settle Balance' for full or partial payments",
    ],
    ctaText: "Track Customer Ledgers",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Receivables Tracking", value: "Real-Time" },
    gradientAccent: "bg-amber-600",
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "cust-3",
    stepNumber: "03",
    badge: "PAYMENT RECOVERY",
    title: "WhatsApp Payment Reminders with 1-Tap UPI",
    description:
      "Recover dues faster without awkward calls. Automated, polite WhatsApp reminders include a 1-tap UPI payment link.",
    bullets: [
      "Reminders before, on, and after the due date",
      "Ledger updates automatically with a thank-you on payment",
    ],
    ctaText: "Automate Reminders",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Payment Recovery", value: "3x Faster" },
    gradientAccent: "bg-emerald-600",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&auto=format&fit=crop&q=85",
  },
];

export const VENDOR_STACKING_CARDS: StackingCardItem[] = [
  {
    id: "ven-1",
    stepNumber: "01",
    badge: "PROCUREMENT",
    title: "1-Click Purchase Orders & Restocking",
    description:
      "Generate itemized POs with agreed vendor rates and taxes, and send them by email or WhatsApp in one tap.",
    bullets: [
      "Auto-generates POs from reorder points and lead times",
      "Tracks PO status: Draft, Sent, Confirmed, Inwarded",
    ],
    ctaText: "Generate Purchase Order",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Procurement Cycle", value: "-65% Time" },
    gradientAccent: "bg-purple-600",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "ven-2",
    stepNumber: "02",
    badge: "GOODS INWARD",
    title: "GRN with 3-Way Invoice Matching",
    description:
      "Check incoming stock against Purchase Orders before booking bills, so damaged or short deliveries never become billing disputes.",
    bullets: [
      "Logs damaged or short units with instant debit notes",
      "Inventory updates automatically on GRN sign-off",
    ],
    ctaText: "Explore GRN System",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Delivery Precision", value: "100%" },
    gradientAccent: "bg-blue-600",
    imageUrl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "ven-3",
    stepNumber: "03",
    badge: "ITC PROTECTION",
    title: "GSTR-2B Input Tax Credit Reconciliation",
    description:
      "Never lose ITC because a vendor missed an upload. Purchase bills are compared with GSTR-2B data before you file.",
    bullets: [
      "Flags defaulting vendors and amount mismatches in real time",
      "Hold payment until the vendor uploads the bill",
    ],
    ctaText: "Reconcile GSTR-2B",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "ITC Loss Prevented", value: "100%" },
    gradientAccent: "bg-emerald-600",
    imageUrl: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=1200&auto=format&fit=crop&q=85",
  },
];

export const TRANSACTION_STACKING_CARDS: StackingCardItem[] = [
  {
    id: "txn-1",
    stepNumber: "01",
    badge: "DOUBLE-ENTRY BOOKS",
    title: "Double-Entry Daybook & Balanced Ledgers",
    description:
      "Every sale, purchase, expense, and transfer is recorded in a real-time daybook where debits and credits match to the paisa.",
    bullets: [
      "Debit/credit check blocks unbalanced vouchers",
      "Filter by date, transaction type, or cashier shift",
    ],
    ctaText: "View Daybook",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Trial Balance Match", value: "100.00%" },
    gradientAccent: "bg-purple-600",
    imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "txn-2",
    stepNumber: "02",
    badge: "BANK MATCHING",
    title: "Bank Statement CSV Reconciliation",
    description:
      "Upload a bank statement CSV and Vinimay auto-matches entries with your books using UTR and cheque references.",
    bullets: [
      "Flags unpresented cheques, pending deposits, and bank fees",
      "One-click confirmation of bank and book balance parity",
    ],
    ctaText: "Reconcile Bank Accounts",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Reconciliation Variance", value: "₹0.00" },
    gradientAccent: "bg-indigo-600",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=85",
  },
  {
    id: "txn-3",
    stepNumber: "03",
    badge: "AUDIT TRAIL",
    title: "MCA-Compliant Audit Trail & Activity Log",
    description:
      "Meet MCA audit trail rules. Every transaction creation, edit, or cancellation is permanently logged with user, IP, and timestamp.",
    bullets: [
      "Tamper-proof log with before-and-after values for edits",
      "CA-ready compliance reports",
    ],
    ctaText: "Check Audit Standards",
    ctaHref: "https://vinimay.sharda.co.in/client-signup",
    statBadge: { label: "Audit Compliance", value: "MCA Certified" },
    gradientAccent: "bg-emerald-600",
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=1200&auto=format&fit=crop&q=85",
  },
];