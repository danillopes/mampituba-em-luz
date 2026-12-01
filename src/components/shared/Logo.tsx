import Image from "next/image";
import { publicPath } from "@/lib/public-path";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Image src={publicPath("/brand/energy-on-logo.webp")} alt="Energy On · Iluminação e Automação" width={786} height={280}
      className={cn("h-auto w-28 shrink-0 sm:w-32", className)} />
  );
}
