import Link from "next/link";
import {
  Clock,
  Heart,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ConnectCtaSection } from "@/components/ConnectCtaSection";
import { ContactForm } from "@/components/ContactForm";
import { GetOnPhoneSection } from "@/components/GetOnPhoneSection";
import { HeroShowcase } from "@/components/HeroShowcase";
import { LifestyleMoments } from "@/components/LifestyleMoments";
import { MatchChatPreview } from "@/components/MatchChatPreview";
import { PhoneOrbitShowcase } from "@/components/PhoneOrbitShowcase";
import { Reveal } from "@/components/Reveal";
import { SmartMatchFeed } from "@/components/SmartMatchFeed";
import { VerificationShowcase } from "@/components/VerificationShowcase";
import { siteConfig } from "@/config/site";
import { legalDocuments } from "@/data/legal";
import { discoveryProfiles } from "@/data/profiles";

const VALUES = [
  {
    icon: Heart,
    title: "Depth Over Endless Swiping",
    description:
      "Connections shouldn't feel exhausting or transactional. Bloom Chat encourages fewer, more thoughtful introductions.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Without Compromise",
    description:
      "Authenticity checks, rapid abuse reporting, and human-reviewed moderation keep our community respectful.",
  },
  {
    icon: Lock,
    title: "Privacy You Can Verify",
    description:
      "Your conversations belong to you. We never sell personal data or train general AI models on private chats.",
  },
  {
    icon: Users,
    title: "Inclusive & Respectful",
    description:
      "Built for consenting adults (18+) across diverse backgrounds, cities, and relationship goals.",
  },
];

export default function HomePage() {
  const licenseDoc = legalDocuments.license;

  return (
    <div className="bg-white dark:bg-[#14050B]">
      {/* 1. Full-Bleed Wine-Tinted Hero with 10s Auto-Match Rings */}
      <HeroShowcase />

      {/* 2. "Get it on phone!" Wine-100 Panel + Waitlist + Coming Soon Store Buttons */}
      <GetOnPhoneSection />

      {/* 3. Pinned Feed Showcase: Phone Screen A -> Screen B & Flipping Chips */}
      <PhoneOrbitShowcase />

      {/* 4. Pinned Verified Showcase: Face-Recognition Mesh */}
      <VerificationShowcase />

      {/* 5. Scrubbed Smart Match Feed: Tilted Cards + Lifestyle Badges */}
      <SmartMatchFeed />

      {/* 6. Real-World Lifestyle Moments Gallery */}
      <Reveal>
        <LifestyleMoments />
      </Reveal>

      {/* 7. Interactive Live Chat Preview */}
      <section
        id="experience"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500 dark:text-wine-300">
                Try It Live
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-[-0.02em] text-ink dark:text-white sm:text-4xl">
                Interactive Bloom Chat Preview
              </h2>
            </div>
            <p className="max-w-md text-sm text-body dark:text-wine-200/80">
              Pick a verified profile, tap an icebreaker or type a message, and
              experience real-time replies right here.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={90}>
          <MatchChatPreview profiles={discoveryProfiles} />
        </Reveal>
      </section>

      {/* 8. About Us Section */}
      <section
        id="about"
        className="scroll-mt-20 border-y border-wine-100 bg-wine-50/60 dark:border-wine-400/15 dark:bg-[#1E0710]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <div className="rounded-[32px] border border-wine-200/80 bg-white p-8 shadow-[0_20px_60px_rgba(27,18,24,0.06)] dark:border-wine-400/25 dark:bg-[#260A14] sm:p-10">
              <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500 dark:text-wine-300">
                About {siteConfig.name}
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-[-0.02em] text-ink dark:text-white sm:text-4xl">
                Reimagining Modern Connections With Warmth, Trust &amp; Intention
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-body dark:text-wine-200/85">
                {siteConfig.name} was created by {siteConfig.legalEntity} with a
                clear conviction: finding someone special starts with a real
                conversation—not noisy algorithms or attention-seeking gimmicks.
                We combine thoughtful design with secure full-stack engineering
                so every connection feels calm, authentic, and protected.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {VALUES.map((value) => {
                  const Icon = value.icon;
                  return (
                    <div
                      key={value.title}
                      className="group rounded-[24px] border border-wine-200/70 bg-wine-50/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-wine-400 dark:border-wine-400/20 dark:bg-[#1A0710]"
                    >
                      <Icon className="h-5 w-5 text-wine-500 transition-transform duration-300 group-hover:scale-110 dark:text-wine-300" />
                      <h3 className="mt-3 text-lg font-bold text-ink dark:text-white">
                        {value.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-body dark:text-wine-200/80">
                        {value.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Contact Us Section */}
      <section
        id="contact"
        className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500 dark:text-wine-300">
              Get In Touch
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-[-0.02em] text-ink dark:text-white sm:text-4xl">
              Contact {siteConfig.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-body dark:text-wine-200/85">
              Questions about your account, safety tools, privacy requests, or
              partnerships? Message our team directly or reach us at our office.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delayMs={80}>
            <ContactForm />
          </Reveal>

          <Reveal className="space-y-5 lg:col-span-5" delayMs={150}>
            <div className="rounded-[24px] border border-wine-200/80 bg-white p-6 shadow-xs transition hover:border-wine-400 dark:border-wine-400/20 dark:bg-[#260A14]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-wine-500 dark:text-wine-300" />
                <div>
                  <h3 className="text-lg font-bold text-ink dark:text-white">
                    Registered Office Address
                  </h3>
                  <address className="mt-2 text-sm not-italic leading-relaxed text-body dark:text-wine-200/85">
                    <strong className="block text-ink dark:text-white">
                      {siteConfig.legalEntity}
                    </strong>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.postalCode}
                    <br />
                    {siteConfig.address.country}
                  </address>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-[24px] border border-wine-200/80 bg-white p-6 shadow-xs transition hover:border-wine-400 dark:border-wine-400/20 dark:bg-[#260A14]">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-wine-500 dark:text-wine-300" />
                <div className="text-sm">
                  <h3 className="text-lg font-bold text-ink dark:text-white">
                    Email Channels
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-body dark:text-wine-200/85">
                    <li>
                      General:{" "}
                      <a
                        href={`mailto:${siteConfig.contact.generalEmail}`}
                        className="font-medium text-wine-500 hover:underline dark:text-wine-200"
                      >
                        {siteConfig.contact.generalEmail}
                      </a>
                    </li>
                    <li>
                      Support:{" "}
                      <a
                        href={`mailto:${siteConfig.contact.supportEmail}`}
                        className="font-medium text-wine-500 hover:underline dark:text-wine-200"
                      >
                        {siteConfig.contact.supportEmail}
                      </a>
                    </li>
                    <li>
                      Privacy:{" "}
                      <a
                        href={`mailto:${siteConfig.contact.privacyEmail}`}
                        className="font-medium text-wine-500 hover:underline dark:text-wine-200"
                      >
                        {siteConfig.contact.privacyEmail}
                      </a>
                    </li>
                    <li>
                      Legal:{" "}
                      <a
                        href={`mailto:${siteConfig.contact.legalEmail}`}
                        className="font-medium text-wine-500 hover:underline dark:text-wine-200"
                      >
                        {siteConfig.contact.legalEmail}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-wine-100 pt-4 text-sm text-body dark:border-wine-400/15 dark:text-wine-200/85">
                <Phone className="h-5 w-5 shrink-0 text-wine-500 dark:text-wine-300" />
                <span>{siteConfig.contact.phone}</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-body dark:text-wine-200/85">
                <Clock className="h-5 w-5 shrink-0 text-wine-500 dark:text-wine-300" />
                <span>{siteConfig.contact.hours}</span>
              </div>
            </div>

            <div className="rounded-[24px] border border-wine-200 bg-wine-50 p-6 dark:border-wine-400/25 dark:bg-[#260A14]">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-wine-500 dark:text-wine-200" />
                <div className="text-sm leading-relaxed text-ink/80 dark:text-wine-100">
                  <h3 className="text-lg font-bold text-ink dark:text-white">
                    Grievance &amp; Trust Officer
                  </h3>
                  <p className="mt-1.5">{siteConfig.contact.grievanceOfficer}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. License & Dedicated Legal Pages */}
      <section
        id="license"
        className="scroll-mt-20 border-y border-wine-100 bg-wine-50/60 dark:border-wine-400/15 dark:bg-[#1E0710]"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-eyebrow text-lg font-semibold uppercase text-wine-500 dark:text-wine-300">
                  Governance &amp; Rights
                </p>
                <h2 className="mt-1 text-3xl font-bold tracking-[-0.02em] text-ink dark:text-white">
                  License &amp; Legal Policies
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/privacy"
                  className="bg-wine-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:scale-[1.03]"
                >
                  <ShieldCheck className="h-4 w-4 text-wine-100" />
                  Read Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="inline-flex items-center gap-2 rounded-full border border-wine-200 bg-white px-5 py-2.5 text-xs font-semibold text-wine-600 transition hover:bg-wine-50 dark:border-wine-400/35 dark:bg-[#260A14] dark:text-wine-200"
                >
                  <Scale className="h-4 w-4" />
                  Read Terms of Service
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {licenseDoc.sections.map((section, idx) => (
              <Reveal key={section.id} delayMs={idx * 70}>
                <div className="h-full rounded-[24px] border border-wine-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-wine-400 dark:border-wine-400/20 dark:bg-[#260A14]">
                  <h3 className="text-xl font-bold text-ink dark:text-white">
                    {section.title}
                  </h3>
                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-body dark:text-wine-200/85">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p.text}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 ? (
                    <ul className="mt-3 space-y-1.5 border-t border-wine-100 pt-3 text-xs text-body dark:border-wine-400/15 dark:text-wine-200/85">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-wine-500 dark:bg-wine-300" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Connect People CTA */}
      <ConnectCtaSection />
    </div>
  );
}
