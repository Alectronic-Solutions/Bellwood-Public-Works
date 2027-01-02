"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Phone } from "lucide-react";
import { LivingPhoto } from "@/components/living/LivingPhoto";
import { StillButton } from "@/components/living/StillButton";
import { phonePools, problems, widePools } from "@/content/problems";
import { services } from "@/content/services";
import { forms } from "@/content/forms";
import { useLanguage, localize } from "@/lib/i18n";
import { withBasePath } from "@/lib/basePath";

const picture = (name: string) => withBasePath(`/images/street/${name}.avif`);
const digits = (phone: string) => phone.replace(/[^0-9+]/g, "");

/**
 * The home page opens on a picture of a Bellwood street. Each problem in it is a button.
 * Choosing one moves the camera to it and shows who fixes it, the form and the number.
 *
 * A few seconds after the page loads, drops land in the standing water and the leaves stir
 * (components/living), until "Pause motion". The camera waits for a choice. The move lasts about one second, and
 * the answer is on the page at once, without waiting for the pictures. The camera move is
 * only for wide screens with motion allowed: the street picture itself zooms, then a sharp
 * close picture of the same spot fades in over it. Phones, and anyone who asks for reduced
 * motion, get the close picture directly.
 */
export function HomeHero() {
  const { strings, language } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const opened = useRef(false);

  /** Fetches the close picture as soon as someone shows interest, so it is there on the click. */
  const warm = (index: number) => {
    if (!window.matchMedia("(min-width: 700px)").matches) return;
    new Image().src = picture(`${index}-close`);
  };

  const choose = (index: number) => setSelected(index);
  const goBack = () => setSelected(null);

  // What was clicked is replaced, so focus moves to what replaced it, both ways.
  const previous = useRef<number | null>(null);
  useEffect(() => {
    if (selected !== null) {
      opened.current = true;
      headingRef.current?.focus();
    } else if (opened.current && previous.current !== null) {
      buttonRefs.current[previous.current]?.focus();
    }
    previous.current = selected;
  }, [selected]);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") goBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const camera = selected === null ? undefined : problems[selected].camera;
  const current = selected === null ? null : localize(problems[selected], language);
  const service = current ? services.find((item) => item.slug === current.serviceSlug) : undefined;
  const form = current?.formId ? forms.find((item) => item.id === current.formId) : undefined;
  const formText = form ? localize(form, language) : undefined;

  return (
    <section className="street" data-open={selected === null ? "false" : "true"} aria-labelledby="street-heading">
      <div className="street-panel">
        <h1 id="street-heading" className="street-title">
          {strings.home.streetHeading}
        </h1>
        {current && service ? (
          <div className="street-answer" role="group" aria-labelledby="street-answer-heading">
            <h2 id="street-answer-heading" ref={headingRef} tabIndex={-1} className="text-xl font-bold text-gov-navy">
              {current.heading}
            </h2>
            <p className="mt-2 text-gov-slate">{current.body}</p>
            <p className="mt-2 text-gov-slate">
              {strings.home.streetHandledBy} <span className="font-bold text-gov-navy">{current.who}</span>
            </p>
            {current.urgentPhone ? (
              <a href={`tel:${digits(current.urgentPhone)}`} className="street-action street-action-main">
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  {strings.home.streetCallNow} <span className="whitespace-nowrap">{current.urgentPhone}</span>
                </span>
              </a>
            ) : null}
            {form && formText ? (
              <a href={withBasePath(form.fileUrl)} className="street-action street-action-main">
                <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  {formText.title} ({strings.meetings.pdfFormat}, {form.fileSizeLabel})
                </span>
              </a>
            ) : null}
            {service.contactPhone ? (
              <a href={`tel:${digits(service.contactPhone)}`} className="street-action">
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  {strings.home.streetCallOffice} {service.contactPhone}
                </span>
              </a>
            ) : null}
            <p className="mt-3">
              <Link href={`/services/${service.slug}`} className="link-body inline-flex min-h-[44px] items-center">
                {strings.home.streetMore} {localize(service, language).name}
              </Link>
            </p>
            <button type="button" onClick={goBack} className="street-back">
              <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
              {strings.home.streetBack}
            </button>
          </div>
        ) : (
          <>
            <p className="mt-3 text-lg text-gov-slate">{strings.home.streetIntro}</p>
            <p className="mt-3 font-bold text-gov-navy">{strings.home.emergencyNote}</p>
            <p className="mt-2">
              <Link href="/services" className="link-body inline-flex min-h-[44px] items-center">
                {strings.home.streetOther}
              </Link>
            </p>
          </>
        )}
      </div>

      <div className="street-stage">
        <picture>
          <source media="(max-width: 699px)" srcSet={picture("phone-wide")} width={760} height={659} />
          {/* The picture is already sized and compressed for each screen, and this site is
              exported with image optimization off, so next/image would add nothing. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={picture("wide")}
            alt={strings.home.streetPictureAlt}
            width={1400}
            height={854}
            fetchPriority="high"
            className="street-picture street-wide"
            style={camera ? { transform: `scale(${camera.zoom}) translate(${camera.x}%, ${camera.y}%)` } : undefined}
          />
        </picture>
        {selected !== null ? (
          <picture key={selected}>
            <source media="(max-width: 699px)" srcSet={picture(`phone-${selected}`)} width={900} height={780} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={picture(`${selected}-close`)} alt="" width={1680} height={1024} className="street-picture street-close" />
          </picture>
        ) : null}
        {selected === null ? <LivingPhoto wide={widePools} phone={phonePools} /> : null}
        {/* Below the wide layout, the picture carries numbers that match the buttons and can
            be tapped. The buttons are the same control for the keyboard and screen readers. */}
        {selected === null
          ? problems.map((problem, index) => (
              <span
                key={problem.id}
                className="street-dot"
                aria-hidden="true"
                onClick={() => choose(index)}
                style={
                  {
                    "--x": `${problem.wide.x}%`,
                    "--y": `${problem.wide.y}%`,
                    "--px": `${problem.phone.x}%`,
                    "--py": `${problem.phone.y}%`,
                  } as React.CSSProperties
                }
              >
                <span>{index + 1}</span>
              </span>
            ))
          : null}
        {selected === null ? <StillButton /> : null}
      </div>

      <div className="street-list" hidden={selected !== null}>
        <h2 className="street-list-heading">{strings.home.streetListLabel}</h2>
        <ul>
          {problems.map((problem, index) => (
            <li
              key={problem.id}
              data-below={problem.labelBelow ? "true" : undefined}
              style={
                {
                  "--x": `${problem.wide.x}%`,
                  "--y": `${problem.wide.y}%`,
                } as React.CSSProperties
              }
            >
              <button
                type="button"
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                onClick={() => choose(index)}
                onPointerEnter={() => warm(index)}
                onFocus={() => warm(index)}
              >
                <span className="street-key" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{localize(problem, language).label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
