import { pageMetadata } from "@/lib/seo";
import { LegalDocumentView } from "@/components/LegalDocumentView";
import { legalDocuments } from "@/data/legal";

export const metadata = pageMetadata("Terms of Service & Usage", "Read Bloom Chat's Terms of Service covering adult eligibility, random matching, paid features, creator earnings, refunds and community responsibilities.", "/terms");

export default function TermsOfServicePage() {
  return <LegalDocumentView document={legalDocuments.terms} />;
}
