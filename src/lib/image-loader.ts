/**
 * Loader de imagens do next/image.
 * Arquivos locais (/public) são servidos como estão — exporte já em WebP/AVIF.
 * Se usar imagens de outro domínio, libere-o também no `img-src` do next.config.ts.
 */
type LoaderArgs = { src: string; width: number; quality?: number };

export default function imageLoader({ src, width }: LoaderArgs): string {
  if (src.startsWith("/")) return src.includes("?") ? `${src}&w=${width}` : `${src}?w=${width}`;
  return src;
}
