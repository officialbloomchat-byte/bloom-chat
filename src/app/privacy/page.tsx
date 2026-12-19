import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";
import { legalDocuments } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: legalDocuments.privacy.subtitle,
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentView document={legalDocuments.privacy} />;
}
