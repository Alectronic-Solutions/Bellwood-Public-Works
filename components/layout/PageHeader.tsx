import { withBasePath } from "@/lib/basePath";

interface PageHeaderProps {
  /** Path under /public, for example /images/headers/street.avif. A "-small" copy sits beside it. */
  imageSrc: string;
}

/**
 * A decorative photograph across the top of interior pages.
 *
 * It carries no information the page does not already state in its heading, so it takes an
 * empty alt and is hidden from assistive technology. Deliberately no text is placed over the
 * photo: overlaying a heading on an arbitrary image cannot guarantee 4.5:1. The picture is
 * taller than the band that shows it, so it can drift as the page scrolls (see globals.css).
 * Phones get a shorter band and a much smaller file.
 */
export function PageHeader({ imageSrc }: PageHeaderProps) {
  return (
    <div className="page-photo" aria-hidden="true">
      <picture>
        <source
          media="(max-width: 639px)"
          srcSet={withBasePath(imageSrc.replace(".avif", "-small.avif"))}
          width={900}
          height={620}
        />
        <img src={withBasePath(imageSrc)} alt="" width={2400} height={1060} fetchPriority="high" />
      </picture>
    </div>
  );
}
