"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface SiteSearchFormProps {
  /** "header" is the desktop box in the masthead, "mobile" the full width row below it. */
  variant: "header" | "mobile";
  id: string;
}

export function SiteSearchForm({ variant, id }: SiteSearchFormProps) {
  const { strings } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search/?q=${encodeURIComponent(trimmed)}`);
  }

  const isHeader = variant === "header";

  return (
    <form role="search" onSubmit={handleSubmit} className="flex w-full items-stretch">
      <label htmlFor={id} className="sr-only">
        {strings.header.searchLabel}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={strings.header.searchPlaceholder}
        className={`min-h-[44px] min-w-0 flex-1 rounded-l border border-r-0 border-gov-control-border bg-white px-3 text-base text-gov-navy placeholder:text-gov-slate ${
          isHeader ? "w-64 xl:w-72" : "w-full"
        }`}
      />
      <button
        type="submit"
        className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-r bg-gov-navy px-3 font-bold text-white hover:bg-gov-blue"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
        <span className={isHeader ? "" : "sr-only"}>{strings.header.searchButton}</span>
      </button>
    </form>
  );
}
