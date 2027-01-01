"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Clock } from "lucide-react";
import { useLanguage, localize } from "@/lib/i18n";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { sections } from "@/content/sections";
import { departments } from "@/content/departments";
import { staff } from "@/content/staff";
import { footerDepartmentLinks } from "@/content/nav";
import { withBasePath } from "@/lib/basePath";
import { EmailText } from "@/components/layout/EmailText";

/** Stable anchor id so other pages can deep link to a single division. */
function departmentSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’]/g, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function DepartmentsPage() {
  const { strings, language } = useLanguage();
  const section = sections.find((item) => item.id === "about")!;

  const entries = departments.map((department) => {
    const localized = localize(department, language);
    // Staff records carry the department name, so they join on that.
    const members = staff
      .filter((member) => member.department === department.name)
      .map((member) => localize(member, language));
    const serviceLink = footerDepartmentLinks.find((link) => link.label === department.name);

    return { department, localized, members, serviceLink, slug: departmentSlug(department.name) };
  });

  return (
    <InteriorLayout
      wide
      section={section}
      currentHref="/departments"
      headerImage="/images/headers/blocks.avif"
      breadcrumbs={[{ label: strings.departments.heading }]}
      heading={strings.departments.heading}
      intro={strings.departments.intro}
      sidebar={
        <RelatedLinks
          links={[
            { href: "/contact", label: strings.pages.contactDirectoryHeading },
            { href: "/services", label: strings.pages.servicesHeading },
            { href: "/projects", label: strings.projects.heading },
          ]}
        />
      }
    >
      <div className="divisions">
        {entries.map(({ localized, members, serviceLink, slug }) => (
          <section key={slug} id={slug} aria-labelledby={`${slug}-heading`} className="division">
            <div className="photo aspect-[3/2]">
              {/* Decorative: the division name beside it says what it is. */}
              <Image
                src={withBasePath(localized.photo)}
                alt=""
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 id={`${slug}-heading`} className="text-2xl font-bold text-gov-navy">
                {localized.name}
              </h2>

              <dl className="mt-3 flex flex-col gap-2 text-base">
                <div className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gov-blue" aria-hidden="true" />
                  <dt className="sr-only">{strings.departments.phoneLabel}:</dt>
                  <dd className="min-w-0 text-gov-slate">
                    <a
                      href={`tel:${localized.phone.replace(/[^0-9+]/g, "")}`}
                      className="text-gov-blue underline underline-offset-2 hover:text-gov-navy"
                    >
                      {localized.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gov-blue" aria-hidden="true" />
                  <dt className="sr-only">{strings.departments.emailLabel}:</dt>
                  <dd className="min-w-0 text-gov-slate">
                    <a
                      href={`mailto:${localized.email}`}
                      className="text-gov-blue underline underline-offset-2 hover:text-gov-navy"
                    >
                      <EmailText email={localized.email} />
                    </a>
                  </dd>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gov-blue" aria-hidden="true" />
                  <dt className="sr-only">{strings.departments.hoursLabel}:</dt>
                  <dd className="min-w-0 text-gov-slate">{localized.hours}</dd>
                </div>
              </dl>

              <h3 className="mt-5 text-base font-bold text-gov-navy">{strings.departments.servicesHeading}</h3>
              {serviceLink ? (
                <p className="mt-1">
                  <Link
                    href={serviceLink.href}
                    className="text-gov-blue underline underline-offset-2 hover:text-gov-navy"
                  >
                    {language === "es" ? serviceLink.labelEs : serviceLink.label}
                  </Link>
                </p>
              ) : (
                <p className="mt-1 text-sm text-gov-slate">{strings.departments.noServices}</p>
              )}

              <h3 className="mt-5 text-base font-bold text-gov-navy">{strings.departments.staffHeading}</h3>
              {members.length > 0 ? (
                <ul className="mt-1 flex flex-col gap-3 text-base text-gov-slate">
                  {members.map((member) => (
                    <li key={member.id}>
                      <span className="font-medium text-gov-navy">{member.name}</span>, {member.title}{" "}
                      <a
                        href={`mailto:${member.email}`}
                        className="block w-fit text-gov-blue underline underline-offset-2 hover:text-gov-navy"
                      >
                        <EmailText email={member.email} />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-sm text-gov-slate">{strings.departments.noStaff}</p>
              )}
            </div>
          </section>
        ))}
      </div>
    </InteriorLayout>
  );
}
