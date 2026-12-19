import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";
import { legalDocuments } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Service & Usage",
  description: legalDocuments.terms.subtitle,
};

export default function TermsOfServicePage() {
  return <LegalDocumentView document={legalDocuments.terms} />;
}
