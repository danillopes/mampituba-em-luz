import { publicPath } from "@/lib/public-path";

export type Photo = { src: string; alt: string; ratio?: number };

export function photo(id: string, alt: string, ratio?: number): Photo {
  return { src: publicPath("/media/" + id + ".webp"), alt, ratio };
}

export const photos: { hero: Photo; gallery: Photo[]; interior: Photo } = {
  hero: photo("panorama", "Vista aérea da ponte com iluminação azul nos dois acessos e nas grades", 1.5),
  gallery: [],
  interior: photo("interior", "Painéis azuis nas duas laterais da passarela de madeira", 1590 / 989),
};

export const rgbScenes = [
  { id: "azul", label: "Azul", color: "#4384ff", use: "Novembro Azul" },
  { id: "rosa", label: "Rosa", color: "#f45a9b", use: "Outubro Rosa" },
  { id: "verde", label: "Verde", color: "#36bd78", use: "Eventos e campanhas institucionais" },
  { id: "dourado", label: "Âmbar", color: "#edb556", use: "Iluminação comemorativa e arquitetural" },
].map((item) => ({ ...item, photo: photo(item.id === "azul" ? "proposta-06-azul-vivo" : "rgb-" + item.id, "Ponte Pênsil com iluminação " + item.label.toLowerCase()) }));

export const campaignViews = [
  { id: "aerea", label: "Vista aérea" },
  { id: "escadaria", label: "Escadaria" },
  { id: "passarela", label: "Passarela" },
] as const;

export const campaigns = [
  { id: "outubro-rosa", label: "Outubro Rosa", color: "#F45A9B" },
  { id: "novembro-azul", label: "Novembro Azul", color: "#2874FF" },
  { id: "ano-novo", label: "Ano Novo", color: "#FFF1D6" },
].map((campaign) => ({
  ...campaign,
  views: campaignViews.map((view) => {
    const filename = campaign.id === "novembro-azul" && view.id === "escadaria"
      ? "proposta-06-azul-vivo"
      : campaign.id === "novembro-azul" && view.id === "passarela"
        ? "interior"
        : campaign.id + (view.id === "aerea" ? "" : "-" + view.id);
    return { ...view, photo: photo(filename, view.label + " da Ponte Pênsil no tema " + campaign.label) };
  }),
}));
