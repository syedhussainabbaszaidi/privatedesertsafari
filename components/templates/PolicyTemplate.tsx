import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { InnerBanner } from "@/components/ui/InnerBanner";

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

  return (
    <>
      <InnerBanner
        breadcrumbs={crumbs}
        eyebrow={`Policies · ${SITE_CONFIG.name}`}
        title={title}
        intro={subtitle}
        image="/images/opt/private-desert-safari.webp"
        imageAlt="Serene Dubai desert dunes at twilight"
      />

      <section
        data-surface="ivory"
        className="section-md bg-[var(--surface)] text-[var(--text)]"
      >
        <div className="container-editorial max-w-4xl">
          <div className="max-w-[68ch] space-y-9">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-[1.6rem] font-medium text-ink">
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
