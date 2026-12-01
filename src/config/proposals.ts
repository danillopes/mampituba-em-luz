import { photo } from "./images";

export type Item = { equipment: string; quantity: number | null; unitPrice: number | null };
export type Budget = {
  items: Item[];
  materials: number | null;
  infrastructure: number | null;
  installation: number | null;
  investment: number | null;
  watts: number | null;
  monthlyKwh: number | null;
  warranty: string | null;
  schedule: string | null;
};

const emptyBudget = (): Budget => ({
  items: [{ equipment: "Projetores", quantity: null, unitPrice: null }],
  materials: null, infrastructure: null, installation: null, investment: null,
  watts: null, monthlyKwh: null, warranty: null, schedule: null,
});

const entries = [
  { image: "proposta-05", title: "Projetores alinhados no topo", description: "Projetores alinhados em pares no coroamento. Os cabos recebem luz pelas duas extremidades e os pilares ganham reforço descendente.", points: ["Cabos de aço e pilares", "Lateral de concreto da escada", "Ponto de luz próximo ao banco"] },
  { image: "proposta-06-azul-vivo", title: "Travessia iluminada", description: "A proposta completa integra a torre, o acesso e o contorno dos painéis metálicos até a outra margem, com iluminação azul em destaque.", points: ["Cabos de acesso e concreto da escada", "Pilares e pórtico da outra margem", "Contorno LED nas grades da passarela"], led: true },
  { image: "proposta-03-led-escadaria", title: "Travessia e escadaria com LED", description: "Além dos painéis da passarela, os contornos de LED iluminam os guarda-corpos da escadaria de acesso.", points: ["Contorno LED nas grades da escadaria e da passarela", "Luz nos cabos de acesso e nas faces dos pilares", "Luz azul no pórtico da outra margem"], led: true },
];

export const proposals = entries.map(({ image, ...entry }, index) => {
  const number = String(index + 1).padStart(2, "0");
  const budget = emptyBudget();
  if ("led" in entry && entry.led) budget.items.push({ equipment: "Iluminação linear LED dos painéis", quantity: null, unitPrice: null });
  return { ...entry, id: "proposta-" + number, label: "Proposta " + number, photo: photo(image, entry.title + " na Ponte Pênsil"), budget };
});

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const quantity = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
export const money = (value: number | null) => value === null ? "A definir" : currency.format(value);
export const measure = (value: number | null, unit = "") => value === null ? "A definir" : quantity.format(value) + (unit ? " " + unit : "");
