import { content } from "@/config/content";
import { ExternalIcon, PinIcon } from "../shared/Icons";

export function Location() {
  const { title, text, mapsUrl } = content.location;
  return (
    <section id="local" aria-labelledby="local-title" className="section-y border-t border-smoke bg-graphite">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <PinIcon size={28} className="text-brand" />
          <h2 id="local-title" className="type-h2 mt-6">
            {title}
          </h2>
          <p className="type-lead mt-6 max-w-[46ch]">{text}</p>
        </div>
        <div className="lg:col-span-5 lg:justify-self-end">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Abrir no Google Maps <ExternalIcon size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
