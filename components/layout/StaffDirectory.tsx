"use client";

import { staff } from "@/content/staff";
import { useLanguage, localize } from "@/lib/i18n";
import { EmailText } from "./EmailText";

interface StaffDirectoryProps {
  limit?: number;
}

// Extensions reach the main switchboard first, so the dial string pauses before
// sending them. The visible text stays in the readable "ext. 1200" form.
function dialString(mainLine: string, extension: string): string {
  return `${mainLine.replace(/[^0-9+]/g, "")},,${extension}`;
}

export function StaffDirectory({ limit }: StaffDirectoryProps = {}) {
  const { strings, language } = useLanguage();
  const allStaff = staff.map((member) => localize(member, language));
  const localizedStaff = typeof limit === "number" ? allStaff.slice(0, limit) : allStaff;
  const mainLine = strings.footer.phone;

  // Two short columns per person: who they are, then how to reach them. A five column
  // table would only fit by scrolling sideways, which buries the email address.
  return (
    <section aria-labelledby="staff-directory-heading" className="mt-8">
      <h2 className="text-xl font-semibold text-gov-navy" id="staff-directory-heading">
        {strings.pages.staffDirectoryHeading}
      </h2>
      <p className="mt-2 text-gov-slate">{strings.pages.staffDirectoryIntro}</p>

      <ul className="mt-4 divide-y divide-gov-border border-y border-gov-border">
        {localizedStaff.map((member) => (
          <li key={member.id} className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-2">
            <div className="min-w-0">
              <p className="font-semibold text-gov-navy">{member.name}</p>
              <p className="mt-1 text-sm text-gov-slate">{member.title}</p>
              {!member.title.includes(member.department) && (
                <p className="text-sm text-gov-slate">{member.department}</p>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm">
                <a href={`tel:${dialString(mainLine, member.extension)}`} className="link-body">
                  {mainLine} ext. {member.extension}
                </a>
              </p>
              <p className="mt-1 text-sm">
                <a href={`mailto:${member.email}`} className="link-body">
                  <EmailText email={member.email} />
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
