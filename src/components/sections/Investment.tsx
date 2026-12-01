"use client";

import { useState } from "react";
import { measure, money, proposals } from "@/config/proposals";

function Calculator() {
  const [watts, setWatts] = useState("");
  const [hours, setHours] = useState("");
  const [rate, setRate] = useState("");
  const valid = (value: string) => value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0;
  const daily = valid(watts) && valid(hours) && Number(hours) <= 24 ? Number(watts) * Number(hours) / 1000 : null;
  const monthly = daily === null ? null : daily * 30;
  const monthlyCost = monthly !== null && valid(rate) ? monthly * Number(rate) : null;
  const annual = monthlyCost === null ? null : monthlyCost * 12;
  return (
    <div className="calculator">
      <h3 className="type-h3">Calculadora de consumo</h3>
      <p className="type-meta">Estimativa para 30 dias de uso por mês e 12 meses por ano.</p>
      <div className="calculator-inputs">
        <label>Potência total (W)<input type="number" inputMode="decimal" min="0" step="any" value={watts} onChange={(event) => setWatts(event.target.value)} /></label>
        <label>Horas de uso por dia<input type="number" inputMode="decimal" min="0" max="24" step="any" value={hours} onChange={(event) => setHours(event.target.value)} /></label>
        <label>Tarifa (R$/kWh)<input type="number" inputMode="decimal" min="0" step="any" value={rate} onChange={(event) => setRate(event.target.value)} /></label>
      </div>
      <dl className="calculator-results" aria-live="polite">
        <div><dt>Consumo mensal</dt><dd>{measure(monthly, "kWh")}</dd></div>
        <div><dt>Custo mensal</dt><dd>{money(monthlyCost)}</dd></div>
        <div><dt>Custo anual</dt><dd>{money(annual)}</dd></div>
      </dl>
    </div>
  );
}

export function Investment({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const proposal = proposals[selected];
  const budget = proposal.budget;
  return (
    <section id="investimento" aria-labelledby="investimento-title" className="section-y scene-section">
      <div className="container-x">
        <p className="section-kicker">Orçamento e energia</p>
        <h2 id="investimento-title" className="type-h2">Investimento</h2>
        <div className="budget-select"><label htmlFor="budget-proposal">Proposta</label><select id="budget-proposal" value={selected} onChange={(event) => onSelect(Number(event.target.value))}>
          {proposals.map((item, index) => <option key={item.id} value={index}>{item.label} · {item.title}</option>)}
        </select></div>
        <div className="budget-layout">
          <div className="table-wrap">
            <table>
              <caption>Equipamentos da {proposal.label.toLowerCase()}</caption>
              <thead><tr><th scope="col">Equipamento</th><th scope="col">Quantidade</th><th scope="col">Valor unitário</th><th scope="col">Subtotal</th></tr></thead>
              <tbody>{budget.items.map(({ equipment, quantity, unitPrice }) => <tr key={equipment}>
                <th scope="row">{equipment}</th><td>{measure(quantity)}</td><td>{money(unitPrice)}</td><td>{money(quantity === null || unitPrice === null ? null : quantity * unitPrice)}</td>
              </tr>)}</tbody>
            </table>
          </div>
          <dl className="compact-specs">
            <div><dt>Materiais</dt><dd>{money(budget.materials)}</dd></div>
            <div><dt>Infraestrutura</dt><dd>{money(budget.infrastructure)}</dd></div>
            <div><dt>Instalação</dt><dd>{money(budget.installation)}</dd></div>
            <div><dt>Investimento total</dt><dd>{money(budget.investment)}</dd></div>
            <div><dt>Potência instalada</dt><dd>{measure(budget.watts, "W")}</dd></div>
            <div><dt>Consumo estimado</dt><dd>{measure(budget.monthlyKwh, "kWh/mês")}</dd></div>
            <div><dt>Garantia</dt><dd>{budget.warranty ?? "A definir"}</dd></div>
            <div><dt>Prazo de execução</dt><dd>{budget.schedule ?? "A definir"}</dd></div>
          </dl>
        </div>
        <div className="table-wrap comparison-table">
          <table>
            <caption>Comparativo das três propostas</caption>
            <thead><tr><th scope="col">Proposta</th><th scope="col">Investimento</th><th scope="col">Potência</th><th scope="col">Consumo mensal</th><th scope="col">Prazo</th></tr></thead>
            <tbody>{proposals.map((item, index) => <tr key={item.id} data-current={index === selected}>
              <th scope="row"><button type="button" className="link-line" onClick={() => onSelect(index)}>{item.label} · {item.title}</button></th>
              <td>{money(item.budget.investment)}</td><td>{measure(item.budget.watts, "W")}</td><td>{measure(item.budget.monthlyKwh, "kWh")}</td><td>{item.budget.schedule ?? "A definir"}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <Calculator />
      </div>
    </section>
  );
}
