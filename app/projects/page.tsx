"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { expandDateTokens } from "@/lib/dates";
import { InteriorLayout } from "@/components/layout/InteriorLayout";
import { BarYears, ProjectBar, barRange } from "@/components/layout/ProjectBars";
import { RelatedLinks } from "@/components/layout/RelatedLinks";
import { sections } from "@/content/sections";
import { projects } from "@/content/projects";

export default function ProjectsPage() {
  const { strings, language } = useLanguage();
  const section = sections.find((item) => item.id === "about")!;
  const [status, setStatus] = useState("all");

  // Filter on the English status so the selection survives a language switch.
  const statuses = useMemo(() => Array.from(new Set(projects.map((project) => project.status))), []);

  const localized = useMemo(
    () =>
      projects.map((project) => ({
        ...project,
        ...(language === "es" ? project.es : {}),
        statusKey: project.status,
      })),
    [language],
  );

  const filtered = useMemo(
    () => (status === "all" ? localized : localized.filter((project) => project.statusKey === status)),
    [localized, status],
  );

  // One calendar for every project, whatever is filtered, so the bars never jump.
  const range = useMemo(() => barRange(projects.map((project) => project.timeline)), []);

  return (
    <InteriorLayout
      wide
      section={section}
      currentHref="/projects"
      breadcrumbs={[{ label: strings.projects.heading }]}
      heading={strings.projects.heading}
      intro={strings.projects.intro}
      sidebar={
        <RelatedLinks
          links={[
            { href: "/meetings", label: strings.pages.meetingsHeading },
            { href: "/notices", label: strings.pages.noticesHeading },
            { href: "/departments", label: strings.departments.heading },
          ]}
        />
      }
    >
      <div className="flex flex-col gap-1 sm:max-w-xs">
        <label htmlFor="project-status-filter" className="text-sm font-medium text-gov-navy">
          {strings.projects.statusFilterLabel}
        </label>
        <select
          id="project-status-filter"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded border border-gov-control-border bg-white px-3 py-2 text-sm text-gov-slate"
        >
          <option value="all">{strings.projects.allStatuses}</option>
          {statuses.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <p aria-live="polite" className="mt-4 text-sm text-gov-slate">
        {filtered.length} {strings.projects.countLabel}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-4 text-gov-slate">{strings.projects.empty}</p>
      ) : (
        <div className="bars mt-6">
          <BarYears range={range} />
          <ul>
            {filtered.map((project) => (
              <li key={project.id} className="bar-row">
                <div>
                  <h2 className="text-xl font-bold leading-snug text-gov-navy">{project.name}</h2>
                  <p className="mt-1 font-bold text-gov-slate">{project.status}</p>
                </div>
                <div className="bar-track">
                  <ProjectBar timeline={project.timeline} range={range} done={project.statusKey === "Completed"} />
                  <p className="text-gov-slate">{project.description}</p>
                  <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[1fr_1fr_1.6fr]">
                    <div>
                      <dt className="font-bold text-gov-navy">{strings.projects.divisionLabel}</dt>
                      <dd className="text-gov-slate">{project.division}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-gov-navy">{strings.projects.budgetLabel}</dt>
                      <dd className="text-gov-slate">{project.budget}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-gov-navy">{strings.projects.timelineLabel}</dt>
                      <dd className="text-gov-slate">{expandDateTokens(project.timeline, language)}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </InteriorLayout>
  );
}
