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
  { title: "Torre e cabos", description: "Primeiro estudo com projetores no topo e na base do pórtico junto à escadaria.", points: ["Cabos de aço do acesso", "Faces dos dois pilares"] },
  { title: "Pilares e cabos em dois sentidos", description: "Os cabos recebem luz da base e as faces dos pilares recebem luz de cima e de baixo.", points: ["Projetores junto à escada", "Iluminação ascendente e descendente nos pilares", "Ponto de luz próximo ao banco"] },
  { title: "Concreto da escada em destaque", description: "O estudo acrescenta luz na lateral da escada abaixo do guarda-corpo e mantém os canhões do topo apagados.", points: ["Cabos a partir do pé da escada", "Concreto lateral da escada", "Pilares iluminados pela base"] },
  { title: "Iluminação pela base", description: "Todos os pontos de luz da cena estão na parte baixa, com um reforço lateral na base do pilar direito.", points: ["Cabos e concreto da escada", "Reforço no pilar direito", "Ponto de luz próximo ao banco"] },
  { title: "Projetores alinhados no topo", description: "Projetores alinhados em pares no coroamento. Os cabos recebem luz pelas duas extremidades e os pilares ganham reforço descendente.", points: ["Cabos de aço e pilares", "Lateral de concreto da escada", "Ponto de luz próximo ao banco"] },
  { title: "Travessia iluminada", description: "A proposta completa integra a torre, o acesso e o contorno dos painéis metálicos até a outra margem, com brilho suavizado.", points: ["Cabos de acesso e concreto da escada", "Pilares e pórtico da outra margem", "Contorno LED nas grades da passarela"], led: true },
];

export const proposals = entries.map((entry, index) => {
  const id = "proposta-0" + (index + 1);
  const budget = emptyBudget();
  if ("led" in entry && entry.led) budget.items.push({ equipment: "Iluminação linear LED dos painéis", quantity: null, unitPrice: null });
  return { ...entry, id, label: "Proposta 0" + (index + 1), photo: photo(id, entry.title + " na Ponte Pênsil"), budget };
});

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const quantity = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
export const money = (value: number | null) => value === null ? "A definir" : currency.format(value);
export const measure = (value: number | null, unit = "") => value === null ? "A definir" : quantity.format(value) + (unit ? " " + unit : "");
