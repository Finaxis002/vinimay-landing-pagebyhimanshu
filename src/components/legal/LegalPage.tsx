import React from "react";
import type { ReactNode } from "react";
import { Mail, Clock } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const LEGAL_CONTACT_EMAIL = "finaxis.in@gmail.com";

export type LegalSection = {
  id: string;
  title: string;
  body: ReactNode;
};

const CONTAINER_CLASS =
  "container mx-auto px-4 sm:px-8 md:px-6 lg:px-8 xl:px-14";

export default function LegalPage({
  title,
  lastUpdated,
  intro,
  sections,
}: {
  title: string;
  lastUpdated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen w-full bg-[#f8f7ff] text-slate-800">
      <Navbar />

      <main className={`${CONTAINER_CLASS} pb-14 pt-24 sm:pt-28`}>
        {/* Clean Header: Title on left, Last updated on right */}
        <div className="border-b border-[#8f4cf4]/15 pb-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1f1b5c] sm:text-4xl">
              {title}
            </h1>

            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200/80">
              <Clock className="h-3.5 w-3.5 text-[#7552da]" />
              Last updated: {lastUpdated}
            </span>
          </div>

          <div className="mt-2 max-w-4xl space-y-1.5 text-sm leading-6 text-slate-600 sm:text-[14px] [&_a]:font-medium [&_a]:text-[#555ACF] [&_a]:underline [&_a]:underline-offset-2">
            {intro}
          </div>
        </div>

        {/* Two-column Content Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[350px_1fr] lg:items-start">
          {/* Sidebar Table of Contents */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav
              aria-label="On this page"
              className="rounded-2xl border border-[#8f4cf4]/15 bg-white p-5 shadow-[0_10px_30px_rgba(117,82,218,0.06)]"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#7552da]">
                On this page
              </p>
              <ol className="mt-3.5 space-y-1 text-sm">
                {sections.map(({ id, title: heading }, index) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="group flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-slate-600 transition-colors hover:bg-[#f5f2ff] hover:text-[#1f1b5c]"
                    >
                      <span className="mt-0.5 text-xs font-semibold tabular-nums text-[#7552da]/75 group-hover:text-[#7552da]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-4 hidden rounded-2xl border border-[#8f4cf4]/15 bg-white p-5 shadow-[0_10px_30px_rgba(117,82,218,0.04)] lg:block">
              <p className="text-sm font-bold text-[#1f1b5c]">Have questions?</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                Reach out to our team for any privacy or legal inquiries.
              </p>
              <a
                href={`mailto:${LEGAL_CONTACT_EMAIL}`}
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#555ACF] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {LEGAL_CONTACT_EMAIL}
              </a>
            </div>
          </aside>

          {/* Document Body */}
          <article className="rounded-3xl border border-[#8f4cf4]/15 bg-white p-6 shadow-[0_18px_50px_rgba(117,82,218,0.06)] sm:p-10">
            <div className="divide-y divide-slate-100">
              {sections.map(({ id, title: heading, body }, index) => (
                <section
                  key={id}
                  id={id}
                  className="scroll-mt-28 py-7 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f3efff] text-xs font-bold tabular-nums text-[#7552da]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-xl font-bold tracking-tight text-[#1f1b5c] sm:text-2xl">
                      {heading}
                    </h2>
                  </div>

                  <div className="mt-3.5 space-y-3 pl-0 text-[15px] leading-7 text-slate-700 sm:pl-10 [&_a]:break-words [&_a]:font-medium [&_a]:text-[#555ACF] [&_a]:underline [&_a]:decoration-[#555ACF]/40 [&_a]:underline-offset-2 hover:[&_a]:decoration-[#555ACF] [&_h3]:pt-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#1f1b5c] [&_strong]:font-semibold [&_strong]:text-slate-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-[#7552da]">
                    {body}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
