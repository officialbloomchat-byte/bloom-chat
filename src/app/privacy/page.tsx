import { pageMetadata } from "@/lib/seo";
import { LegalDocumentView } from "@/components/LegalDocumentView";
import { legalDocuments } from "@/data/legal";

export const metadata = pageMetadata("Privacy Policy", "Read Bloom Chat's Privacy Policy for details about account data, chat privacy, audio and video permissions, retention and your privacy choices.", "/privacy");

export default function PrivacyPolicyPage() {
  return <LegalDocumentView document={legalDocuments.privacy} />;
}
