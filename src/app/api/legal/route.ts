import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { legalDocuments, type LegalDocument } from "@/data/legal";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const docParam = searchParams.get("doc");

  if (docParam) {
    if (
      docParam === "privacy" ||
      docParam === "terms" ||
      docParam === "license"
    ) {
      return NextResponse.json({
        entity: siteConfig.legalEntity,
        copyright: siteConfig.copyrightNotice,
        document: legalDocuments[docParam as LegalDocument["slug"]],
      });
    }
    return NextResponse.json(
      { error: "Unknown legal document. Use privacy, terms, or license." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    entity: siteConfig.legalEntity,
    address: siteConfig.address,
    copyright: siteConfig.copyrightNotice,
    documents: Object.values(legalDocuments).map((doc) => ({
      slug: doc.slug,
      title: doc.title,
      version: doc.version,
      lastUpdated: doc.lastUpdated,
      url: doc.slug === "license" ? "/#license" : `/${doc.slug}`,
    })),
  });
}
