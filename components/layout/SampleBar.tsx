"use client";

/* The thin bar at the top that says this is a sample site. The same bar is on every demo.
   The small script runs before the bar paints, so a closed bar stays closed for the visit. */
import { useLanguage } from "@/lib/i18n";

const script =
  "(function () {var root = document.documentElement, key = 'sample-bar', closed = false;try { closed = sessionStorage.getItem(key) === 'closed'; } catch (e) {}root.setAttribute('data-sample-bar', closed ? 'closed' : 'open');document.addEventListener('click', function (e) {var b = e.target.closest && e.target.closest('.sample-bar button');if (!b) return;root.setAttribute('data-sample-bar', 'closed');try { sessionStorage.setItem(key, 'closed'); } catch (err) {}var next = document.querySelector('header a, header button, main');if (next) {if (next.tagName === 'MAIN' && !next.hasAttribute('tabindex')) next.setAttribute('tabindex', '-1');next.focus({ preventScroll: true });}});})();";

export default function SampleBar() {
  const t = useLanguage().strings.sampleBar;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <aside className="sample-bar" aria-label={t.label}>
        <p>
          <span className="sb-long">{t.long}</span>
          <span className="sb-short">{t.short}</span>
        </p>
        <a href="sms:+12099207285">
          <span className="sb-long">{t.text}</span>
          <span className="sb-short">{t.textShort}</span>
        </a>
        <a className="sb-long" href="https://alectronicsolutions.com/">{t.more}</a>
        <button type="button" aria-label={t.close}>
          <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </aside>
    </>
  );
}
