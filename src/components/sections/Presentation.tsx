"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Header } from "./Header";
import { Gallery } from "./Gallery";
import { Interior, Simulator } from "./Simulator";
import { Investment } from "./Investment";

const slides = [
  ["inicio", "Início"], ["projeto", "O projeto"], ["propostas", "Propostas"],
  ["simulador", "Simulador RGB"], ["travessia", "Passarela"], ["investimento", "Investimento"],
] as const;

export function Presentation({ hero, project, footer }: { hero: ReactNode; project: ReactNode; footer: ReactNode }) {
  const [presenting, setPresenting] = useState(false);
  const [slide, setSlide] = useState(0);
  const [selected, setSelected] = useState(1);
  const wasFullscreen = useRef(false);

  function goTo(index: number) {
    const next = Math.max(0, Math.min(index, slides.length - 1));
    setSlide(next);
    document.getElementById(slides[next][0])?.scrollIntoView({ block: "start", behavior: "auto" });
  }

  async function togglePresentation() {
    if (presenting) {
      setPresenting(false);
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
      return;
    }
    setPresenting(true);
    requestAnimationFrame(() => goTo(0));
    await document.documentElement.requestFullscreen?.().catch(() => {});
  }

  useEffect(() => {
    const onFullscreen = () => {
      if (!document.fullscreenElement && wasFullscreen.current) setPresenting(false);
      wasFullscreen.current = Boolean(document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => document.removeEventListener("fullscreenchange", onFullscreen);
  }, []);

  useEffect(() => {
    if (!presenting) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || document.querySelector("dialog[open]") || (event.target instanceof HTMLElement && event.target.closest("input, select, textarea, [contenteditable=true]"))) return;
      if (event.key === "Escape") {
        setPresenting(false);
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
        return;
      }
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
      const navigationLine = 120;
      const current = Math.max(0, slides.findLastIndex(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= navigationLine));
      goTo(current + (forward ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [presenting]);

  return (
    <div className={presenting ? "is-presenting" : undefined}>
      <Header onPresentation={togglePresentation} presenting={presenting} />
      <main id="conteudo">
        {hero}{project}
        <Gallery selected={selected} onSelect={setSelected} />
        <Simulator />
        <Interior />
        <Investment selected={selected} onSelect={setSelected} />
      </main>
      {footer}
      {presenting && <nav className="presentation-bar" aria-label="Etapas da apresentação">
        <button type="button" onClick={() => goTo(slide - 1)} disabled={slide === 0}>Anterior</button>
        <span aria-live="polite">{slides[slide][1]} · {slide + 1}/{slides.length}</span>
        <button type="button" onClick={() => goTo(slide + 1)} disabled={slide === slides.length - 1}>Próxima</button>
      </nav>}
    </div>
  );
}
