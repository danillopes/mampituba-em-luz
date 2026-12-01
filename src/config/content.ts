export type Fact = { label: string; value: string };
export type TimelineItem = { year: string; title: string; text: string };

export const content = {
  hero: {
    eyebrow: "Passo de Torres (SC) · Torres (RS)",
    title: "MAMPITUBA EM LUZ",
    lead: "Projeto de revitalização luminotécnica da Ponte Pênsil.",
    quote: "Uma nova perspectiva para um cartão-postal que une duas cidades.",
    credit: "Proposta apresentada por Energy On à Prefeitura de Passo de Torres.",
    cta: { label: "Explorar projeto", href: "#projeto" },
  },
  project: {
    title: "O projeto",
    lead: "Iluminação arquitetural para o cartão-postal que une as duas margens do Rio Mampituba.",
    paragraphs: ["A proposta explora a iluminação dos pilares, dos cabos de acesso, da escadaria e dos guarda-corpos da passagem suspensa. As cenas permitem comparar a distribuição da luz e visualizar cores para diferentes ocasiões."],
    facts: [
      { label: "Patrimônio e identidade", value: "Valorizar a arquitetura da ponte e a paisagem do Rio Mampituba." },
      { label: "Experiência urbana", value: "Incentivar o turismo noturno e fortalecer a identidade visual do município." },
      { label: "Iluminação programável", value: "Apoiar campanhas e datas comemorativas, com potencial de eficiência energética a avaliar no projeto executivo." },
    ],
  },
  timeline: [] as TimelineItem[],
  location: { title: "Localização", text: "Entre Passo de Torres (SC) e Torres (RS).", mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ponte+P%C3%AAnsil+Passo+de+Torres" },
  contact: { phone: "+55 (51) 99665-9170", phoneHref: "tel:+5551996659170", address: "Av. Beira Rio, 1370 · Passo de Torres, SC" },
};
