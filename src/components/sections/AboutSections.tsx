import {
  ArrowUpRight,
  Boxes,
  Calculator,
  HeartHandshake,
  Receipt,
  ScanBarcode,
  ShieldCheck,
  Truck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getAppUrl } from "@/lib/app-url";
import { Reveal } from "../common/Reveal";

const PURPLE = "#6B4FBB";

function Section({
  id,
  eyebrow,
  children,
  className,
}: {
  id?: string;
  eyebrow: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("border-b border-black/10", className)}>
      <div className="mx-auto max-w-[1500px] px-6 sm:px-[62px]">
        <div className="flex items-center gap-3 border-b border-black/10 py-6">
          <span
            className="grid size-7 place-items-center rounded-full text-white"
            style={{ background: PURPLE }}
          >
            <Sparkles className="size-3.5" />
          </span>
          <span className="font-mono text-[12px] font-bold uppercase tracking-[0.25em] text-[#1F1B2A]">
            {eyebrow}
          </span>
        </div>
        {children}
      </div>
    </section>
  );
}

const stats = [
  { n: "₹0", l: "100% Free GST billing & accounting" },
  { n: "40,000+", l: "Indian businesses & traders" },
  { n: "24/7", l: "Secure cloud access on any device" },
];

const pillars = [
  {
    icon: Calculator,
    title: "GST Accounting",
    text: "Double-entry ledgers, GSTR-1/3B ready reports, and bank reconciliations that stay accurate without spreadsheet juggling.",
  },
  {
    icon: Receipt,
    title: "GST & Non-GST Billing",
    text: "Create professional GST invoices, quotes, and WhatsApp payment reminders in seconds and track them until paid.",
  },
  {
    icon: ScanBarcode,
    title: "POS",
    text: "A fast counter experience with barcode scanning, live stock and every sale flowing into your books.",
  },
  {
    icon: Users,
    title: "Customer Management",
    text: "Keep every customer profile and purchase history in one place, with real-time receivables so you always know who owes you and how much.",
  },
  {
    icon: Truck,
    title: "Vendor Management",
    text: "Track every supplier, purchase and due date, with live payables so you pay the right amount at the right time.",
  },
  {
    icon: Boxes,
    title: "Inventory Management",
    text: "Live stock levels that update automatically with every sale and purchase, so you never oversell or overstock.",
  },
];
const values = [
  {
    icon: Zap,
    title: "Start billing in minutes",
    text: "No complex setup or training required. Sign up, add your business details, and send your first GST invoice in under two minutes.",
  },
  {
    icon: ShieldCheck,
    title: "Your data, yours",
    text: "Encrypted, backed up and never sold. Your books and your customers stay in your hands, and you can take them with you any time.",
  },
  {
    icon: Users,
    title: "Built with you",
    text: "We design alongside shop owners and accountants, so every screen matches how business really runs at the counter and at month end.",
  },
  {
    icon: HeartHandshake,
    title: "Grows with you",
    text: "From your first invoice to your tenth outlet, we keep adding what you need, with real people on hand when you need help.",
  },
];

export default function AboutSections() {
  return (
    <div className="bg-[#F6F4F0] text-[#1F1B2A]">
      {/* 02 STORY */}
      <Section id="story" eyebrow="Our story">
        <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-3">
          <Reveal className="lg:col-span-2 lg:pr-16">
            <p className="text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
              We started Vinimay because running a business should not mean
              running between five different tools.
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-black/60">
              Too many owners were stitching together billing apps, paper
              registers and accounting spreadsheets. Vinimay brings it all into
              one calm, connected system so your numbers always match and your
              time goes back to the work you love.
            </p>
          </Reveal>
          <div className="space-y-8 lg:pl-8">
            {stats.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1}>
                <div className="border-t border-black/10 pt-5">
                  <div
                    className="text-5xl font-bold tracking-tight"
                    style={{ color: PURPLE }}
                  >
                    {s.n}
                  </div>
                  <div className="mt-1 text-sm text-black/55">{s.l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 03 WHAT WE DO */}
      <Section id="what" eyebrow="What we do">
        <div className="py-12 sm:py-16">
          <Reveal>
            <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              One platform for the whole money flow.
            </h2>
          </Reveal>
          <div className="mt-12 border-t border-black/10">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} y={24}>
                <div className="group grid items-center gap-4 border-b border-black/10 py-8 transition-colors hover:bg-white/70 sm:grid-cols-[80px_1fr_2fr_40px] sm:px-4">
                  <span className="font-mono text-xs text-black/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-[#ECE8F7] text-[#6B4FBB] transition-colors group-hover:bg-[#6B4FBB] group-hover:text-white">
                      <Icon className="size-4" />
                    </span>
                    <h3 className="text-2xl font-semibold">{title}</h3>
                  </div>
                  <p className="text-black/60">{text}</p>
                  <ArrowUpRight className="hidden size-5 text-black/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#6B4FBB] sm:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 04 VALUES */}
      <Section id="values" eyebrow="What we believe">
        <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-3">
          {/* Left: sticky statement */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                  Four ideas we build everything on.
                </h2>
                <p className="mt-5 max-w-sm text-black/60">
                  They guide every feature we ship and every conversation we
                  have with the businesses we serve.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right: open list, no cards */}
          <div className="border-t border-black/10 lg:col-span-2">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} y={24}>
                <div className="group relative grid items-baseline gap-3 border-b border-black/10 py-8 sm:grid-cols-[64px_1fr_auto] sm:gap-6">
                  <span className="font-mono text-xs text-black/40 transition-colors group-hover:text-[#6B4FBB]">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="text-3xl font-semibold tracking-tight transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#6B4FBB] sm:text-4xl">
                      {title}
                    </h3>
                    <p className="mt-3 max-w-xl text-black/60">{text}</p>
                  </div>

                  <Icon className="hidden size-6 text-black/20 transition-all duration-300 group-hover:rotate-6 group-hover:text-[#6B4FBB] sm:block" />

                  {/* purple underline that draws in on hover */}
                  <span className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-[#6B4FBB] transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* 05 CTA */}
      <Section eyebrow="Get started" className="border-b-0">
        <Reveal className="py-16 sm:py-24">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#211E2A] p-8 text-white sm:flex-row sm:items-center sm:p-14">
            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Ready to run your business from one place?
            </h2>
            <a
              href={getAppUrl("/client-signup")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#1F1B2A] transition-transform hover:scale-105"
            >
              Start free <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
