"use client";

import { useMemo, useState } from "react";
import { services } from "@/content/services";
import { useLanguage, localize } from "@/lib/i18n";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { sections } from "@/content/sections";
import { FilterTabs } from "@/components/layout/FilterTabs";
import { ServiceLinks } from "@/components/services/ServiceLinks";
import { RelatedLinks } from "@/components/layout/RelatedLinks";

export default function ServicesPage() {
  const { strings, language } = useLanguage();
  const [category, setCategory] = useState("all");
  const section = sections.find((item) => item.id === "services")!;

  const localized = useMemo(() => services.map((service) => localize(service, language)), [language]);

  // Filter on the English category so the selection survives a language switch.
  const options = useMemo(() => {
    const keys = Array.from(new Set(services.map((service) => service.category))).sort();
    return [
      { value: "all", label: strings.services.allCategoriesLabel, count: services.length },
      ...keys.map((key) => {
        const members = services.filter((service) => service.category === key);
        return { value: key, label: localize(members[0], language).category, count: members.length };
      }),
    ];
  }, [language, strings]);

  const filtered = useMemo(
    () => localized.filter((_, index) => category === "all" || services[index].category === category),
    [localized, category],
  );

  const resultsMessage = strings.services.resultsCount
    .replace("{count}", String(filtered.length))
    .replace("{total}", String(localized.length));

  return (
    <InteriorLayout
      wide
      section={section}
      currentHref="/services"
      headerImage="/images/headers/street.avif"
      breadcrumbs={[{ label: strings.pages.servicesHeading }]}
      heading={strings.pages.servicesHeading}
      intro={strings.pages.servicesIntro}
      lastUpdatedIso="2026-06-02"
      sidebar={
        <RelatedLinks
          links={[
            { href: "/forms", label: strings.nav.forms },
            { href: "/contact", label: strings.pages.contactDirectoryHeading },
          ]}
        />
      }
    >
      <FilterTabs label={strings.services.categoryFilterLabel} options={options} value={category} onChange={setCategory} />

      <p aria-live="polite" className="mt-5 text-base text-gov-slate">
        {resultsMessage}
      </p>

      <div className="mt-5">
        <ServiceLinks services={filtered} />
      </div>
    </InteriorLayout>
  );
}
