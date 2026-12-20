import { ConnectCtaSection } from "@/components/ConnectCtaSection";
import { HeroShowcase } from "@/components/HeroShowcase";
import { PhoneOrbitShowcase } from "@/components/PhoneOrbitShowcase";
import { SmartMatchFeed } from "@/components/SmartMatchFeed";
import { VerificationShowcase } from "@/components/VerificationShowcase";
import { ExperienceLinks } from "@/components/ExperienceLinks";
import { StructuredData } from "@/components/StructuredData";
import { siteConfig } from "@/config/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Random Stranger Chat, Dating & Creators", siteConfig.description, "/");

export default function HomePage() {
  return (
    <div className="bg-white">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: siteConfig.name, url: absoluteUrl(), logo: absoluteUrl("/images/bloom-icon.png") },
          { "@type": "WebSite", "@id": absoluteUrl("/#website"), name: siteConfig.name, url: absoluteUrl(), description: siteConfig.description, inLanguage: "en", publisher: { "@id": absoluteUrl("/#organization") } },
          { "@type": "WebPage", "@id": absoluteUrl("/#webpage"), name: "Bloom Chat — Random Stranger Chat, Dating & Creators", url: absoluteUrl(), description: siteConfig.description, isPartOf: { "@id": absoluteUrl("/#website") } },
        ],
      }} />
      {/* Section 1: Hero (100vh dark wine-tinted rounded container) */}
      <HeroShowcase />
      <section id="about" aria-labelledby="bloom-experiences" className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10">
        <h2 id="bloom-experiences" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Random chat, dating and creator connections</h2>
        <p className="mb-8 mt-4 max-w-3xl text-lg leading-relaxed text-body">Meet new people through one-to-one stranger chat, explore Dating Cards, or discover Bloom&apos;s creator community. Start with a conversation and choose how you connect. For adults 18+; join the waitlist for early access.</p>
        <ExperienceLinks />
      </section>

      {/* Section 2: Pinned Feed Showcase (Phone Screen A -> Screen B + Flipping Chips) */}
      <PhoneOrbitShowcase />

      {/* Section 3: Pinned Verified Showcase (Full-bleed -> Shrink Right + Face-Mesh Draw) */}
      <VerificationShowcase />

      {/* Section 4: Smart Match Feed (Tilted ProfileCards + Lifestyle Badges) */}
      <SmartMatchFeed />

      {/* Section 5: Connect people CTA */}
      <ConnectCtaSection />
    </div>
  );
}
