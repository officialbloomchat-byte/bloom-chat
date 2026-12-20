import Link from "next/link";
import { ExperienceLinks } from "@/components/ExperienceLinks";
import { StructuredData } from "@/components/StructuredData";
import { WaitlistButton } from "@/components/WaitlistButton";
import type { Experience } from "@/data/experiences";
import { absoluteUrl } from "@/lib/seo";

export function ExperiencePage({ experience }: { experience: Experience }) {
  return (
    <article className="mx-auto max-w-[1200px] px-6 pb-20 pt-32 sm:px-10">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebPage", "@id": absoluteUrl(`${experience.path}#webpage`), url: absoluteUrl(experience.path), name: experience.title, description: experience.description, isPartOf: { "@id": absoluteUrl("/#website") }, inLanguage: "en", breadcrumb: { "@id": absoluteUrl(`${experience.path}#breadcrumb`) } },
          { "@type": "BreadcrumbList", "@id": absoluteUrl(`${experience.path}#breadcrumb`), itemListElement: [
            { "@type": "ListItem", position: 1, name: "Bloom Chat", item: absoluteUrl() },
            { "@type": "ListItem", position: 2, name: experience.label, item: absoluteUrl(experience.path) },
          ] },
        ],
      }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-body"><Link href="/" className="underline underline-offset-4">Bloom Chat</Link><span aria-hidden="true"> / </span><span aria-current="page">{experience.label}</span></nav>
      <p className="text-sm font-semibold uppercase tracking-widest text-wine-600">Meet. Chat. Connect.</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-ink sm:text-6xl">{experience.heading}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-body">{experience.intro}</p>
      <div className="mt-8"><WaitlistButton label="Join the early-access waitlist" /></div>
      <p className="mt-3 text-sm text-body">For adults 18+. App availability and feature eligibility apply.</p>
      <div className="my-16 grid gap-8 md:grid-cols-3">
        {experience.sections.map((section) => <section key={section.title}><h2 className="text-2xl font-semibold text-ink">{section.title}</h2><p className="mt-4 leading-relaxed text-body">{section.text}</p></section>)}
      </div>
      <section aria-labelledby="questions" className="rounded-3xl bg-wine-50 p-6 sm:p-10">
        <h2 id="questions" className="text-3xl font-bold text-ink">Frequently asked questions</h2>
        {experience.faqs.map((faq) => <details key={faq.question} className="border-b border-wine-200 py-5 last:border-0"><summary className="cursor-pointer font-semibold text-ink">{faq.question}</summary><p className="mt-3 max-w-3xl leading-relaxed text-body">{faq.answer}</p></details>)}
      </section>
      <section className="mt-16"><h2 className="mb-6 text-2xl font-bold text-ink">More ways to connect</h2><ExperienceLinks exclude={experience.path} /></section>
      <p className="mt-10 text-sm text-body">Before joining, read our <Link href="/terms" className="underline">Terms of Service</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
    </article>
  );
}
