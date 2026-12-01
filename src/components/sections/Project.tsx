import { content } from "@/config/content";

export function Project() {
  const { title, lead, paragraphs, facts } = content.project;
  return (
    <section id="projeto" aria-labelledby="projeto-title" className="section-y border-t border-smoke bg-ink">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="projeto-title" className="type-h2">
            {title}
          </h2>
          <p className="type-lead mt-8 max-w-[48ch]">{lead}</p>
          {paragraphs.map((text) => (
            <p key={text} className="mt-5 max-w-[60ch] text-silver">
              {text}
            </p>
          ))}
        </div>

        {facts.length > 0 && (
          <dl className="grid content-start gap-px bg-smoke lg:col-span-5 lg:col-start-8">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-ink py-5">
                <dt className="type-meta uppercase tracking-[0.14em]">{fact.label}</dt>
                <dd className="type-h3 mt-1 text-paper">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
