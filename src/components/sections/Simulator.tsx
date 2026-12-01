"use client";

import { useEffect, useState } from "react";
import { campaigns, campaignViews, photos, rgbScenes } from "@/config/images";
import { SceneImage } from "./Gallery";

export function Simulator() {
  const [rgb, setRgb] = useState(0);
  const [campaign, setCampaign] = useState(1);
  const [view, setView] = useState(0);
  const color = rgbScenes[rgb];
  const selectedCampaign = campaigns[campaign];
  const perspective = selectedCampaign.views[view];

  useEffect(() => {
    rgbScenes.forEach((item) => { const image = new window.Image(); image.src = item.photo.src; });
  }, []);

  return (
    <section id="simulador" aria-labelledby="rgb-title" className="section-y scene-section">
      <div className="container-x">
        <p className="section-kicker">Cenas de iluminação</p>
        <h2 id="rgb-title" className="type-h2">Simulador RGB</h2>
        <div className="rgb-layout mt-8">
          <div className="scene rgb-image" key={color.id}><SceneImage photo={color.photo} sizes="(min-width: 1024px) 62vw, 100vw" /></div>
          <div className="rgb-controls">
            <div className="color-options" aria-label="Cores da iluminação">
              {rgbScenes.map((item, index) => (
                <button key={item.id} type="button" aria-pressed={rgb === index} className="color-choice" onClick={() => setRgb(index)}>
                  <span aria-hidden="true" style={{ backgroundColor: item.color }} /><span>{item.label}</span>
                </button>
              ))}
            </div>
            <div aria-live="polite"><h3 className="type-h3">{color.label}</h3><p className="type-meta mt-2">{color.use}</p></div>
          </div>
        </div>
        <div className="campaign-block">
          <h3 className="type-h3">Datas comemorativas</h3>
          <div className="switch-row" aria-label="Temas comemorativos">
            {campaigns.map((item, index) => <button className="btn btn-ghost btn-sm" key={item.id} type="button" aria-pressed={campaign === index} onClick={() => setCampaign(index)}>{item.label}</button>)}
          </div>
          <div className="switch-row" aria-label="Perspectiva dos temas">
            {campaignViews.map((item, index) => <button className="btn btn-ghost btn-sm" key={item.id} type="button" aria-pressed={view === index} onClick={() => setView(index)}>{item.label}</button>)}
          </div>
          <figure aria-live="polite">
            <div className="scene campaign-image" key={selectedCampaign.id + perspective.id}><SceneImage photo={perspective.photo} /></div>
            <figcaption className="type-meta mt-3">{selectedCampaign.label} · {perspective.label}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Interior() {
  return (
    <section id="travessia" aria-labelledby="travessia-title" className="section-y scene-section">
      <div className="container-x">
        <p className="section-kicker">Experiência dos pedestres</p>
        <h2 id="travessia-title" className="type-h2">Por dentro da travessia</h2>
        <p className="type-lead mt-4 max-w-[54ch]">Os painéis iluminados acompanham o caminho dos pedestres e realçam a perspectiva da passarela sobre o rio.</p>
        <div className="scene interior-image mt-8"><SceneImage photo={photos.interior} /></div>
      </div>
    </section>
  );
}
