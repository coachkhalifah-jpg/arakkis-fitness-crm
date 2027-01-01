import Link from "next/link";
import { notFound } from "next/navigation";
import { legalDocumentBySlug, legalDocuments } from "@/lib/legal/documents";

export function generateStaticParams() {
  return legalDocuments.map((document) => ({ slug: document.slug }));
}

export default async function LegalDocumentPage({ params }: { params: Promise<{ slug: string }> }) {
  const document = legalDocumentBySlug((await params).slug);
  if (!document) notFound();
  return (
    <div className="legal-document-page">
      <nav className="home-nav legal-document-nav" aria-label="Legal document navigation">
        <Link className="home-mark" href="/" aria-label="Arakkis home">
          ARAKKIS
        </Link>
        <Link className="home-admin-link" href="/events">
          Back to events <span aria-hidden="true">↗</span>
        </Link>
      </nav>
      <main className="legal-document-main">
        <article className="legal-document-article">
          <p className="legal-document-kicker">Eoke LLC</p>
          <h1>{document.title}</h1>
          <p className="legal-document-meta">
            Version {document.version} · Effective {document.effectiveDate} · Owner approved
          </p>
          <hr className="legal-document-rule" />
          <div className="legal-document-body">
            {document.bodyText !== undefined ? (
              <div className="legal-document-exact">{document.bodyText}</div>
            ) : (
              document.sections.map((section) => (
                <section key={`${document.slug}-${section.heading ?? "intro"}`}>
                  {section.heading ? <h2>{section.heading}</h2> : null}
                  <p>{section.text}</p>
                </section>
              ))
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
