import { content } from "@/config/content";
import { Logo } from "../shared/Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-x footer-inner">
        <div>
          <Logo className="w-40 sm:w-48" />
          <p className="mt-4 font-semibold">Mampituba em Luz</p>
          <p className="type-meta">Projeto apresentado por Energy On</p>
        </div>
        <div>
          <p className="type-meta">{content.contact.address}</p>
          <p><a className="link-line" href={content.contact.phoneHref}>{content.contact.phone}</a></p>
          <a className="link-line text-brand" href="https://energy-on.vercel.app/" target="_blank" rel="noopener noreferrer">Site oficial da Energy On</a>
        </div>
      </div>
      <p className="container-x type-meta pt-6">Imagens ilustrativas de simulações conceituais do projeto.</p>
    </footer>
  );
}
