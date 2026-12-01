import { content } from "@/config/content";

/** Linha do tempo. Só aparece quando `content.timeline` tem itens. */
export function Timeline() {
  if (!content.timeline.length) return null;
  return (
    <section id="historia" aria-labelledby="historia-title" className="section-y border-t border-smoke bg-graphite">
      <div className="container-x">
        <h2 id="historia-title" className="type-h2">
          História
        </h2>
        <ol className="mt-14 grid gap-px bg-smoke">
          {content.timeline.map((item) => (
            <li key={item.year + item.title} className="grid gap-3 bg-graphite py-8 md:grid-cols-12 md:gap-8">
              <p className="type-h3 text-brand md:col-span-2">{item.year}</p>
              <h3 className="type-h3 md:col-span-4">{item.title}</h3>
              <p className="text-silver md:col-span-6">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
