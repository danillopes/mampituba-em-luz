"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { measure, money, proposals } from "@/config/proposals";
import type { Photo } from "@/config/images";

export function SceneImage({ photo, sizes = "100vw", className = "" }: { photo: Photo; sizes?: string; className?: string }) {
  return <Image src={photo.src} alt={photo.alt} unoptimized fill sizes={sizes} className={className} />;
}

export function Gallery({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const [comparison, setComparison] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const enlarge = useRef<HTMLButtonElement>(null);
  const compareButton = useRef<HTMLButtonElement>(null);
  const compareHeading = useRef<HTMLHeadingElement>(null);
  const proposal = proposals[selected];
  const comparisonIndex = comparison === selected ? (selected + 1) % proposals.length : comparison;
  const compared = comparisonIndex === null ? null : proposals[comparisonIndex];
  const comparisonOpen = compared !== null;
  const next = (delta: number) => onSelect((selected + proposals.length + delta) % proposals.length);

  function onKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.target instanceof HTMLSelectElement) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      next(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  useEffect(() => {
    const node = dialog.current;
    const button = enlarge.current;
    const restore = () => button?.focus();
    node?.addEventListener("close", restore);
    return () => node?.removeEventListener("close", restore);
  }, []);

  useEffect(() => {
    if (!comparisonOpen) return;
    compareHeading.current?.focus({ preventScroll: true });
    compareHeading.current?.scrollIntoView({ block: "start" });
  }, [comparisonOpen]);

  return (
    <section id="propostas" aria-labelledby="propostas-title" className="section-y scene-section">
      <div className="container-x">
        <p className="section-kicker">Distribuição da luz</p>
        <h2 id="propostas-title" className="type-h2">Propostas luminotécnicas</h2>
        <div className="proposal-stage mt-8" onKeyDown={onKeys}>
          <div>
            <div className="scene proposal-image" key={proposal.id}>
              <SceneImage photo={proposal.photo} sizes="(min-width: 1024px) 65vw, 100vw" />
            </div>
            <div className="proposal-navigation">
              <button className="btn btn-ghost btn-sm" type="button" onClick={() => next(-1)}>Anterior</button>
              <p className="type-meta" aria-live="polite">{selected + 1} de {proposals.length}</p>
              <button className="btn btn-ghost btn-sm" type="button" onClick={() => next(1)}>Próxima</button>
            </div>
          </div>
          <div className="proposal-details" aria-live="polite">
            <p className="section-kicker">{proposal.label}</p>
            <h3 className="type-h3">{proposal.title}</h3>
            <p className="type-meta">{proposal.description}</p>
            <ul className="point-list">{proposal.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <dl className="compact-specs">
              <div><dt>Equipamentos previstos</dt><dd>{proposal.budget.items.map((item) => item.equipment).join(" · ")}</dd></div>
              <div><dt>Investimento total</dt><dd>{money(proposal.budget.investment)}</dd></div>
              <div><dt>Potência instalada</dt><dd>{measure(proposal.budget.watts, "W")}</dd></div>
              <div><dt>Consumo estimado</dt><dd>{measure(proposal.budget.monthlyKwh, "kWh/mês")}</dd></div>
            </dl>
            <div className="flex flex-wrap gap-2">
              <button ref={enlarge} className="btn btn-ghost btn-sm" type="button" onClick={() => dialog.current?.showModal()}>Tela cheia</button>
              <button ref={compareButton} className="btn btn-ghost btn-sm" type="button" aria-controls="comparacao" aria-expanded={comparisonOpen}
                onClick={() => {
                  if (comparisonOpen) {
                    compareHeading.current?.focus();
                    compareHeading.current?.scrollIntoView({ block: "start" });
                  } else {
                    setComparison(selected === 0 ? proposals.length - 1 : 0);
                  }
                }}>
                Comparar lado a lado
              </button>
            </div>
          </div>
          <div className="proposal-thumbs" aria-label="Propostas selecionadas">
            {proposals.map((item, index) => (
              <button key={item.id} className="proposal-thumb" aria-pressed={selected === index} type="button" onClick={() => onSelect(index)}>
                <span className="scene"><SceneImage photo={{ ...item.photo, alt: "" }} sizes="180px" /></span><span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        {compared && (
          <section id="comparacao" className="mt-8 comparison" aria-labelledby="comparacao-title">
            <div className="comparison-heading">
              <h3 ref={compareHeading} id="comparacao-title" tabIndex={-1} className="type-h3">Comparação lado a lado</h3>
              <button className="btn btn-ghost btn-sm" type="button" onClick={() => {
                setComparison(null);
                compareButton.current?.focus();
              }}>Fechar comparação</button>
            </div>
            <div className="comparison-images">
              {[proposal, compared].map((item, column) => (
                <article key={column} className="comparison-column">
                  <label htmlFor={"comparison-" + column}>{column === 0 ? "Primeira proposta" : "Segunda proposta"}</label>
                  <select id={"comparison-" + column} value={column === 0 ? selected : comparisonIndex ?? 0}
                    onChange={(event) => (column === 0 ? onSelect : setComparison)(Number(event.target.value))}>
                    {proposals.map((option, index) => <option key={option.id} value={index} disabled={index === (column === 0 ? comparisonIndex : selected)}>{option.label} · {option.title}</option>)}
                  </select>
                  <div className="scene comparison-image"><SceneImage photo={item.photo} sizes="50vw" /></div>
                  <h4>{item.title}</h4>
                  <ul className="point-list">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <dl className="compact-specs">
                    <div><dt>Investimento</dt><dd>{money(item.budget.investment)}</dd></div>
                    <div><dt>Potência instalada</dt><dd>{measure(item.budget.watts, "W")}</dd></div>
                    <div><dt>Consumo estimado</dt><dd>{measure(item.budget.monthlyKwh, "kWh/mês")}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
      <dialog ref={dialog} className="image-dialog" aria-label="Proposta em tela cheia" onKeyDown={onKeys}>
        <div className="dialog-tools"><p>{proposal.label} · {proposal.title}</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-ghost btn-sm" type="button" onClick={() => next(-1)}>Anterior</button>
            <button className="btn btn-ghost btn-sm" type="button" onClick={() => next(1)}>Próxima</button>
            <button className="btn btn-solid btn-sm" type="button" onClick={() => dialog.current?.close()}>Fechar</button>
          </div>
        </div>
        <div className="scene dialog-image"><SceneImage photo={proposal.photo} /></div>
      </dialog>
    </section>
  );
}
