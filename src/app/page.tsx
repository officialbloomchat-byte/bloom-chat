import { ConnectCtaSection } from "@/components/ConnectCtaSection";
import { HeroShowcase } from "@/components/HeroShowcase";
import { PhoneOrbitShowcase } from "@/components/PhoneOrbitShowcase";
import { SmartMatchFeed } from "@/components/SmartMatchFeed";
import { VerificationShowcase } from "@/components/VerificationShowcase";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Section 1: Hero (100vh dark wine-tinted rounded container) */}
      <HeroShowcase />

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
