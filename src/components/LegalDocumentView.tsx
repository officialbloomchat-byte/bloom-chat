import Link from "next/link";
import { ArrowLeft, CalendarDays, FileText, Mail, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { LegalDocument, LegalParagraph } from "@/data/legal";

function renderFormattedText(text: string) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return parts.map((part, index) => {
    if (part.startsWith("[") && part.endsWith("]")) {
      return (
        <span
          key={`${part}-${index}`}
          className="inline-block rounded-md border border-[#8E1F42]/20 bg-[#FDF2F5] px-1.5 py-0.5 text-[0.92em] font-medium text-[#8E1F42] dark:border-[#E3B6A0]/30 dark:bg-[#481425] dark:text-[#F6E6DD]"
        >
          {part}
        </span>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

function ParagraphBlock({ item }: { item: LegalParagraph }) {
  return (
    <p>
      {item.leadIn ? (
        <strong className="font-semibold text-zinc-900 dark:text-[#FFF9FA]">
          {item.leadIn}{" "}
        </strong>
      ) : null}
      {renderFormattedText(item.text)}
    </p>
  );
}

export function LegalDocumentView({
  document,
}: {
  document: LegalDocument;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl border border-[#8E1F42]/20 bg-gradient-to-br from-[#FDF2F5] via-white to-[#FAF5F7] p-8 shadow-lg shadow-zinc-200/50 dark:border-[#E3B6A0]/25 dark:from-[#481425] dark:via-[#2B0A15] dark:to-[#1B060D] dark:shadow-black/40 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#8E1F42] dark:text-[#E3B6A0]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8E1F42]/25 bg-white px-3 py-1 dark:border-[#E3B6A0]/35 dark:bg-[#320C19]">
            <FileText className="h-3.5 w-3.5" />
            {document.statusLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            {document.lastUpdated}
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-[#FFF9FA] sm:text-5xl">
          {document.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-[#F4D7DF]/90 sm:text-lg">
          {renderFormattedText(document.subtitle)}
        </p>

        {/* Quick Switcher */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-[#8E1F42]/40 hover:text-[#8E1F42] dark:border-[#E3B6A0]/30 dark:bg-[#320C19] dark:text-[#F4D7DF] dark:hover:bg-[#481425]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          {siteConfig.legalNav.map((item) => {
            const active = item.href === `/${document.slug}`;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#8E1F42] text-white"
                    : "border border-zinc-200 bg-white text-zinc-700 hover:border-[#8E1F42]/40 hover:text-[#8E1F42] dark:border-[#E3B6A0]/30 dark:bg-[#320C19] dark:text-[#F4D7DF] dark:hover:bg-[#481425]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content + Sidebar */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-[#E3B6A0]/20 dark:bg-[#260A14]">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E1F42] dark:text-[#E3B6A0]">
                Sections ({document.sections.length})
              </h2>
              <nav
                className="mt-3 max-h-[38vh] space-y-1 overflow-y-auto pr-1"
                aria-label="Document sections"
              >
                {document.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-2.5 py-1.5 text-sm text-zinc-600 transition hover:bg-rose-50 hover:text-[#8E1F42] dark:text-[#F4D7DF]/85 dark:hover:bg-[#481425] dark:hover:text-[#FFF9FA]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-[#E3B6A0]/20 dark:bg-[#260A14]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8E1F42] dark:text-[#E3B6A0]">
                <ShieldCheck className="h-4 w-4" />
                Key Highlights
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-600 dark:text-[#F4D7DF]/85">
                {document.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E1F42] dark:bg-[#E3B6A0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-xs leading-relaxed text-zinc-600 dark:border-[#E3B6A0]/20 dark:bg-[#260A14] dark:text-[#F4D7DF]/85">
              <p className="font-semibold text-zinc-900 dark:text-[#FFF9FA]">
                {siteConfig.legalEntity}
              </p>
              <p className="mt-1">{siteConfig.address.formatted}</p>
              <a
                href={`mailto:${siteConfig.contact.legalEmail}`}
                className="mt-3 inline-flex items-center gap-1.5 font-medium text-[#8E1F42] hover:underline dark:text-[#F6E6DD]"
              >
                <Mail className="h-3.5 w-3.5" />
                {siteConfig.contact.legalEmail}
              </a>
            </div>
          </div>
        </aside>

        <article className="space-y-6 lg:col-span-8">
          {document.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-[#E3B6A0]/20 dark:bg-[#260A14] sm:p-8"
            >
              <h2 className="font-display text-2xl font-semibold text-zinc-900 dark:text-[#FFF9FA]">
                {section.title}
              </h2>

              {section.paragraphs.length > 0 ? (
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-zinc-700 dark:text-[#F4D7DF]/90 sm:text-base">
                  {section.paragraphs.map((paragraph, idx) => (
                    <ParagraphBlock key={idx} item={paragraph} />
                  ))}
                </div>
              ) : null}

              {section.subheading ? (
                <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-[#E3B6A0]/15">
                  <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-[#FFF9FA]">
                    {section.subheading.title}
                  </h3>
                  <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-zinc-700 dark:text-[#F4D7DF]/90 sm:text-base">
                    {section.subheading.paragraphs.map((paragraph, idx) => (
                      <ParagraphBlock key={idx} item={paragraph} />
                    ))}
                  </div>
                </div>
              ) : null}

              {section.table ? (
                <div className="mt-5">
                  <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-[#E3B6A0]/25">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-zinc-200 bg-[#FDF2F5] text-xs font-semibold uppercase tracking-wider text-[#8E1F42] dark:border-[#E3B6A0]/25 dark:bg-[#3B1020] dark:text-[#F6E6DD]">
                          {section.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 dark:divide-[#E3B6A0]/15">
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="align-top odd:bg-white even:bg-zinc-50/60 dark:odd:bg-[#260A14] dark:even:bg-[#2E0D19]"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3.5 leading-relaxed ${
                                  cIdx === 0
                                    ? "min-w-[150px] font-semibold text-zinc-900 dark:text-[#FFF9FA]"
                                    : "text-zinc-700 dark:text-[#F4D7DF]/90"
                                }`}
                              >
                                {renderFormattedText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section.table.captionNote ? (
                    <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-[#F4D7DF]/75">
                      {section.table.captionNote}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {section.afterTableParagraphs &&
              section.afterTableParagraphs.length > 0 ? (
                <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-zinc-700 dark:text-[#F4D7DF]/90 sm:text-base">
                  {section.afterTableParagraphs.map((paragraph, idx) => (
                    <ParagraphBlock key={idx} item={paragraph} />
                  ))}
                </div>
              ) : null}

              {section.contactRows && section.contactRows.length > 0 ? (
                <dl className="mt-5 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/60 dark:divide-[#E3B6A0]/15 dark:border-[#E3B6A0]/20 dark:bg-[#1E0710]">
                  {section.contactRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1.5 px-4 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-sm font-semibold text-zinc-900 dark:text-[#FFF9FA] sm:col-span-4">
                        {row.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-zinc-700 dark:text-[#F4D7DF]/90 sm:col-span-8">
                        <div>{renderFormattedText(row.value)}</div>
                        {row.note ? (
                          <p className="mt-1 text-xs text-zinc-500 dark:text-[#F4D7DF]/70">
                            {row.note}
                          </p>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-4 space-y-2.5 border-t border-zinc-200 pt-4 text-sm leading-relaxed text-zinc-600 dark:border-[#E3B6A0]/15 dark:text-[#F4D7DF]/90">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E1F42] dark:bg-[#E3B6A0]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
