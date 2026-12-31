"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Phone } from "lucide-react";
import { problems } from "@/content/problems";
import { services } from "@/content/services";
import { forms } from "@/content/forms";
import { useLanguage, localize } from "@/lib/i18n";
import { withBasePath } from "@/lib/basePath";

const STEPS = 15;
const FLIGHT_MS = 1100;
const picture = (name: string) => withBasePath(`/images/street/${name}.avif`);
const digits = (phone: string) => phone.replace(/[^0-9+]/g, "");

/**
 * The home page opens on a model of a Bellwood street. Each problem on it is a button.
 * Choosing one moves the camera to it and shows who fixes it, the form and the number.
 *
 * Nothing moves until a person chooses something, the move lasts about one second, and
 * the answer is on the page at once, without waiting for the pictures. The camera move
 * is only for wide screens with motion allowed. Phones, and anyone who asks for reduced
 * motion, get the close picture directly.
 */
export function HomeHero() {
  const { strings, language } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const flights = useRef<Map<number, Promise<HTMLImageElement[]>>>(new Map());
  const run = useRef(0);
  const opened = useRef(false);

  const canFly = useCallback(
    () => window.matchMedia("(min-width: 1200px) and (prefers-reduced-motion: no-preference)").matches,
    [],
  );

  const load = useCallback((index: number) => {
    const known = flights.current.get(index);
    if (known) return known;
    const names = ["wide", ...Array.from({ length: STEPS }, (_, k) => `${index}-${k + 1}`), `${index}-close`];
    const flight = Promise.all(
      names.map(async (name) => {
        const image = new Image();
        image.src = picture(name);
        await image.decode();
        return image;
      }),
    );
    flights.current.set(index, flight);
    flight.catch(() => flights.current.delete(index));
    return flight;
  }, []);

  /** Draws the move on the canvas over the still pictures, then hands back to them. */
  const fly = useCallback(
    async (index: number, back: boolean) => {
      const ticket = ++run.current;
      const canvas = canvasRef.current;
      if (!canvas || !canFly()) return;
      const context = canvas.getContext("2d");
      if (!context) return;
      let frames: HTMLImageElement[];
      try {
        frames = await load(index);
      } catch {
        canvas.dataset.on = "false";
        return;
      }
      if (ticket !== run.current) return;
      const last = frames.length - 1;
      const start = performance.now();
      const draw = (now: number) => {
        if (ticket !== run.current) return;
        const t = Math.min(1, Math.max(0, now - start) / FLIGHT_MS);
        const at = (back ? 1 - t : t) * last;
        const low = Math.floor(at);
        context.globalAlpha = 1;
        context.drawImage(frames[low], 0, 0, canvas.width, canvas.height);
        if (low < last) {
          context.globalAlpha = at - low;
          context.drawImage(frames[low + 1], 0, 0, canvas.width, canvas.height);
        }
        canvas.dataset.on = "true";
        if (t < 1) requestAnimationFrame(draw);
        else canvas.dataset.on = "false";
      };
      requestAnimationFrame(draw);
    },
    [canFly, load],
  );

  const choose = (index: number) => {
    setSelected(index);
    void fly(index, false);
  };

  const goBack = () => {
    if (selected === null) return;
    void fly(selected, true);
    setSelected(null);
  };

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
                  {formText.title} ({form.fileType}, {form.fileSizeLabel})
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
          <source media="(max-width: 699px)" srcSet={picture("phone-wide")} width={900} height={780} />
          {/* The picture is already sized and compressed for each screen, and this site is
              exported with image optimization off, so next/image would add nothing. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={picture("wide")}
            alt={strings.home.streetPictureAlt}
            width={1760}
            height={750}
            fetchPriority="high"
            className="street-picture"
          />
        </picture>
        {selected !== null ? (
          <picture key={selected}>
            <source media="(max-width: 699px)" srcSet={picture(`phone-${selected}`)} width={900} height={780} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={picture(`${selected}-close`)} alt="" width={1760} height={750} className="street-picture street-close" />
          </picture>
        ) : null}
        <canvas ref={canvasRef} width={1408} height={600} data-on="false" aria-hidden="true" className="street-picture street-flight" />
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
                onPointerEnter={() => {
                  if (canFly()) void load(index).catch(() => undefined);
                }}
                onFocus={() => {
                  if (canFly()) void load(index).catch(() => undefined);
                }}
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
