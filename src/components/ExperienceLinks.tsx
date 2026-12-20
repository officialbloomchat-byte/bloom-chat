import Link from "next/link";
import { experiences } from "@/data/experiences";

export function ExperienceLinks({ exclude }: { exclude?: string }) {
  return (
    <nav aria-label="Explore Bloom Chat" className="grid gap-4 sm:grid-cols-3">
      {experiences.filter((item) => item.path !== exclude).map((item) => (
        <Link key={item.path} href={item.path} className="rounded-2xl border border-wine-200 bg-white p-6 text-ink transition hover:border-wine-500 focus-visible:outline-2 focus-visible:outline-wine-500">
          <span className="text-lg font-semibold">{item.label} <span aria-hidden="true">↗</span></span>
          <p className="mt-3 text-sm leading-relaxed text-body">{item.description}</p>
        </Link>
      ))}
    </nav>
  );
}
