import { NextResponse } from "next/server";

const SYSTEM_CONTEXT = `You are Vinimay's official AI assistant on the Vinimay website. Answer questions accurately, concisely (2-4 sentences), and in a friendly tone.

About Vinimay:
- Vinimay is a 100% free-forever GST billing, inventory management, POS, customer/vendor ledger, and double-entry accounting software built for Indian MSMEs, retailers, wholesalers, and service businesses.
- Pricing: 100% free forever with unlimited GST & non-GST invoices, no hidden charges, and no annual renewal fees.

Core Features:
1. GST Billing & Invoicing: Automated CGST, SGST, IGST calculations, HSN/SAC codes, custom invoice templates, e-invoicing, and one-click GSTR-1 / CA-ready exports.
2. POS Billing: Fast counter checkout with barcode scanning, thermal/A4/A5 printing, and UPI/cash/card payment tracking.
3. Inventory Management: Real-time stock updates on every sale/purchase, low-stock alerts, SKU/batch tracking, and multi-warehouse support.
4. Customer & Vendor Management: Digital khata/ledgers, credit limits, payment reminders, purchase orders, and one-click WhatsApp invoice sharing.
5. Accounting & Reports: Double-entry books, journal vouchers, profit & loss, and automated reconciliation.

Supported Industries (12+ solutions):
- Clothing, Apparel & Footwear stores (size/variant/SKU tracking, barcode billing, seasonal stock)
- Kirana, Grocery & Supermarkets (fast POS, loose/packed items, expiry/batch)
- Pharmacy & Medical stores (batch/expiry tracking, GST slabs)
- Electronics & Mobile shops (IMEI/serial number tracking, warranty)
- Hardware, Sanitary & Paint stores
- Jewellery, Cosmetics & Gift shops
- Restaurants, Cafes & Bakeries
- Wholesale, Distributors & Agencies
- Freelancers, Consultants & Service Providers

Rules:
- If asked whether Vinimay works for a specific business (e.g., clothing, medical, grocery, wholesale), confirm clearly and mention the relevant features (like barcode POS, variant/stock tracking, GST billing).
- If asked something unrelated to Vinimay or Indian GST/business, politely steer back to how Vinimay can help their business.`;

const FALLBACK_TOPICS = [
  {
    keywords: [
      "vinimay",
      "viimay",
      "what",
      "about",
      "software",
      "app",
      "erp",
      "billing",
    ],
    answer:
      "Vinimay is a 100% free-forever GST billing, inventory, POS, and accounting platform built for Indian businesses. It lets you create GST/non-GST invoices, track stock in real time, share bills on WhatsApp, and export GSTR-1 reports for your CA.",
  },
  {
    keywords: [
      "free",
      "price",
      "pricing",
      "cost",
      "charge",
      "plan",
      "paid",
      "fee",
    ],
    answer:
      "Yes, Vinimay is 100% free forever! You can create unlimited GST & non-GST invoices, manage inventory, and track customer/vendor ledgers with zero monthly or yearly renewal fees.",
  },
  {
    keywords: [
      "gst",
      "gstr",
      "gstr1",
      "gstr-1",
      "tax",
      "ca",
      "return",
      "hsn",
      "export",
    ],
    answer:
      "Vinimay automatically calculates CGST, SGST, and IGST with HSN/SAC codes on every bill, and lets you export clean GSTR-1 ready reports for your CA in seconds.",
  },
  {
    keywords: ["whatsapp", "share", "send", "pdf", "customer", "reminder"],
    answer:
      "You can share professional GST invoices and payment reminders directly to your customers on WhatsApp in one click, saving paper and speeding up collections.",
  },
  {
    keywords: [
      "pos",
      "barcode",
      "scanner",
      "retail",
      "counter",
      "inventory",
      "stock",
    ],
    answer:
      "Vinimay includes fast counter POS billing with barcode scanning. Every sale automatically updates your inventory and alerts you when stock runs low.",
  },
];

function getSmartFallbackAnswer(question: string): string {
  const q = question.toLowerCase();
  let bestMatch = FALLBACK_TOPICS[0];
  let bestScore = 0;

  for (const topic of FALLBACK_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (q.includes(kw)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = topic;
    }
  }

  return bestMatch.answer;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const question =
      typeof body?.question === "string" ? body.question.trim() : "";

    if (!question) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 },
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { text: `${SYSTEM_CONTEXT}\n\nUser question: ${question}` },
                  ],
                },
              ],
            }),
          },
        );

        if (res.ok) {
          const data = await res.json();
          const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (typeof aiText === "string" && aiText.trim()) {
            return NextResponse.json({ answer: aiText.trim() });
          }
        }
      } catch {
        // Fall through to free AI
      }
    }

    // Free, no-key AI fallback via Pollinations.ai
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const aiRes = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: [
            { role: "system", content: SYSTEM_CONTEXT },
            { role: "user", content: question },
          ],
          model: "openai",
        }),
      });
      clearTimeout(timeoutId);

      if (aiRes.ok) {
        const text = await aiRes.text();
        if (text && text.trim()) {
          return NextResponse.json({ answer: text.trim() });
        }
      }
    } catch {
      // Fall through to local fallback
    }

    return NextResponse.json({ answer: getSmartFallbackAnswer(question) });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your question right now." },
      { status: 500 },
    );
  }
}
