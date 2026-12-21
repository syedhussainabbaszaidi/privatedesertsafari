import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { buildBreadcrumbJsonLd, safeJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export interface PolicySection {
  heading: string;
  body: string;
}

export function PolicyTemplate({
  title,
  subtitle,
  path,
  sections,
}: {
  title: string;
  subtitle: string;
  path: string;
  sections: PolicySection[];
}) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: title, path },
  ];
  const breadcrumbLd = buildBreadcrumbJsonLd(crumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }}
      />

      <section
        data-surface="night"
        className="bg-night-950 pb-12 pt-16 text-ivory lg:pb-16 lg:pt-20"
      >
        <div className="container-editorial max-w-4xl">
          <Breadcrumbs items={crumbs} tone="dark" />
          <p className="type-eyebrow text-gold-300">Policies · {SITE_CONFIG.name}</p>
          <h1 className="type-h1 mt-3 text-ivory">{title}</h1>
          <p className="type-body-lg mt-4 text-mist">{subtitle}</p>
        </div>
      </section>

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial max-w-4xl">
          <div className="max-w-[68ch] space-y-9">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-[1.75rem] font-medium text-ink">
                  {section.heading}
                </h2>
                <p className="type-body mt-2.5 text-stone">{section.body}</p>
              </div>
            ))}

            <div className="border-t border-[var(--border)] pt-6 text-sm text-stone">
              Questions? Contact our Dubai team at{" "}
              <a
                href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                className="font-medium text-ink underline"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              ,{" "}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-medium text-ink underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
              , or{" "}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-whatsapp underline"
              >
                WhatsApp
              </a>
              .
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
