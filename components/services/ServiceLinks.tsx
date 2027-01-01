import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/types";
import { withBasePath } from "@/lib/basePath";

interface ServiceLinksProps {
  services: Service[];
  showSummary?: boolean;
}

/** Every service photo has a 640 pixel copy of the same name in /images/thumbs. */
const thumb = (photo: string) => photo.replace(/^.*\/([^/]+)\.\w+$/, "/images/thumbs/$1.avif");

/** Services as a photo and a name. The whole item is one link. */
export function ServiceLinks({ services, showSummary = true }: ServiceLinksProps) {
  return (
    <ul className="service-links">
      {services.map((service) => (
        <li key={service.slug}>
          <Link href={`/services/${service.slug}`} className="group service-link">
            <span className="photo block aspect-[3/2]">
              {/* Decorative: the service name under it says what it is. */}
              <Image
                src={withBasePath(thumb(service.photo))}
                alt=""
                width={640}
                height={427}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="service-links-text">
            <span className="block text-lg font-bold leading-snug text-gov-navy underline-offset-4 group-hover:underline">
              {service.name}
            </span>
            {showSummary && <span className="mt-1 block text-base text-gov-slate">{service.summary}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
