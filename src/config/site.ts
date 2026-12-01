/**
 * Configuração central do site. Nome, endereço público e menu moram aqui.
 */


function resolveSiteUrl(): string {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  const normalized = envUrl.startsWith("http") ? envUrl : `https://${envUrl}`;
  return normalized.replace(/\/$/, "");
}

export const site = {
  name: "Mampituba em Luz",
  place: "Passo de Torres (SC) · Torres (RS)",
  description: "Projeto de revitalização luminotécnica da Ponte Pênsil. Proposta apresentada por Energy On.",
  url: resolveSiteUrl(),
  locale: "pt_BR",
  nav: [{ id: "inicio", label: "Início" }, { id: "projeto", label: "O projeto" }, { id: "propostas", label: "Propostas" }, { id: "simulador", label: "Simulador RGB" }, { id: "investimento", label: "Investimento" }],
} as const;

export type NavItem = (typeof site.nav)[number];
