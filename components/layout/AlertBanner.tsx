"use client";

import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { notices } from "@/content/notices";
import { useLanguage, localize } from "@/lib/i18n";

/**
 * Urgent notices, held still. This used to be a scrolling marquee with a pause button. A
 * notice someone needs in a hurry should be readable the moment the page opens, and the
 * accessibility statement promises that nothing on the site moves by itself.
 */
export function AlertBanner() {
  const { strings, language } = useLanguage();
  const urgentNotices = notices
    .filter((notice) => notice.urgent && notice.active)
    .map((notice) => localize(notice, language));

  if (urgentNotices.length === 0) return null;

  return (
    <div role="region" aria-label={strings.alert.urgentLabel} className="border-b border-gov-alert-border bg-gov-alert-bg">
      <div className="mx-auto flex max-w-6xl items-start gap-3 px-4 py-1 sm:px-6">
        <TriangleAlert className="mt-3 h-5 w-5 flex-shrink-0 text-gov-alert" aria-hidden="true" />
        <ul className="flex min-w-0 flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
          {urgentNotices.map((notice) => (
            <li key={notice.id}>
              <Link
                href={`/notices/${notice.id}`}
                className="inline-flex min-h-[44px] items-center py-1 text-base font-bold leading-snug text-gov-navy underline underline-offset-2 hover:text-gov-blue"
              >
                {notice.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
