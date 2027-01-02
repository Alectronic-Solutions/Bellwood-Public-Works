"use client";

import Image from "next/image";
import type { Service } from "@/content/types";
import { services } from "@/content/services";
import { forms } from "@/content/forms";
import { departments } from "@/content/departments";
import { withBasePath } from "@/lib/basePath";
import { useLanguage, localize } from "@/lib/i18n";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { ContactCard } from "@/components/layout/ContactCard";
import { RelatedDocuments } from "@/components/layout/RelatedDocuments";
import { ServiceLinks } from "@/components/services/ServiceLinks";
import { sections } from "@/content/sections";

interface ServiceDetailProps {
  service: Service;
}

export function ServiceDetail({ service: rawService }: ServiceDetailProps) {
  const { strings, language } = useLanguage();
  const service = localize(rawService, language);
  const section = sections.find((item) => item.id === "services")!;
  // The division that answers for this service, matched on its published inbox. The
  // service category ("Utilities") is a browsing aid, not an office anyone can call.
  const rawDivision = departments.find((department) => department.email === service.contactEmail);
  const division = rawDivision ? localize(rawDivision, language) : undefined;
  const relatedForms = forms
    .map((form) => localize(form, language))
    .filter((form) => service.relatedFormIds.includes(form.id));

  // Same kind of work first, then whatever comes next on the list, so there are always three.
  const index = services.findIndex((item) => item.slug === service.slug);
  const others = [...services.slice(index + 1), ...services.slice(0, index)];
  const more = [
    ...others.filter((item) => item.category === rawService.category),
    ...others.filter((item) => item.category !== rawService.category),
  ]
    .slice(0, 3)
    .map((item) => localize(item, language));

  return (
    <InteriorLayout
      wide
      section={section}
      currentHref={`/services/${service.slug}`}
      breadcrumbs={[{ href: "/services", label: strings.pages.servicesHeading }, { label: service.name }]}
      heading={service.name}
      intro={service.summary}
      lastUpdatedIso="2026-06-02"
    >
      {/* Explicit dimensions rather than fill, so the reserved space is correct before the
          image loads. Static export runs with the optimizer off. */}
      <div className="photo service-photo">
        <Image src={withBasePath(service.photo)} alt={service.photoAlt} width={1200} height={800} priority />
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-8 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <div>
          <p className="text-lg text-gov-slate">{service.description}</p>

          <h2 className="mt-8 text-2xl font-bold text-gov-navy">{strings.serviceDetail.appliesToHeading}</h2>
          <p className="mt-2 text-gov-slate">{service.whoItAppliesTo}</p>

          <h2 className="mt-8 text-2xl font-bold text-gov-navy">{strings.serviceDetail.howToApplyHeading}</h2>
          <p className="mt-2 text-gov-slate">{service.howToApply}</p>
        </div>

        <div className="flex flex-col gap-6">
          <ContactCard
            departmentName={division?.name ?? service.category}
            phone={service.contactPhone ?? division?.phone}
            email={service.contactEmail ?? division?.email}
            hours={division?.hours}
          />
          <RelatedDocuments
            documents={relatedForms.map((form) => ({
              href: withBasePath(form.fileUrl),
              title: form.title,
              meta: `${strings.meetings.pdfFormat}, ${form.fileSizeLabel}`,
            }))}
          />
        </div>
      </div>

      <section aria-labelledby="more-services" className="mt-12">
        <h2 id="more-services" className="section-rule pb-2 text-2xl font-bold text-gov-navy">
          {strings.services.moreHeading}
        </h2>
        <div className="mt-6">
          <ServiceLinks services={more} showSummary={false} />
        </div>
      </section>
    </InteriorLayout>
  );
}
