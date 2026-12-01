import Image from "next/image";
import { content } from "@/config/content";
import { photos } from "@/config/images";
import { HeroParallax } from "./HeroParallax";

export function Hero() {
  const photo = photos.hero;
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(34rem,100svh)] flex-col overflow-hidden bg-ink"
    >
      {photo ? (
        <HeroParallax>
          <Image src={photo.src} alt={photo.alt} fill preload sizes="100vw" quality={70} className="hero-photo object-cover object-center" />
        </HeroParallax>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_0%,rgb(232_176_74/0.16),transparent_60%),linear-gradient(180deg,#1b1b1b_0%,#141414_100%)]"
        />
      )}

      {photo && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.55)_0%,rgb(0_0_0/0)_25%,rgb(0_0_0/0.15)_50%,rgb(20_20_20/0.88)_85%,#141414_100%)]"
        />
      )}

      <div className="container-x relative mt-auto pt-[calc(var(--header-h)+var(--safe-top)+2rem)] pb-12 lg:pb-16">
        <p className="hero-rise type-meta uppercase tracking-[0.18em]" style={{ ["--d" as string]: "0.35s" }}>
          {content.hero.eyebrow}
        </p>
        <h1
          id="hero-title"
          aria-label={content.hero.title}
          className="type-display hero-title-layout mt-5 text-paper"
          style={{ fontSize: "clamp(2.2rem, 0.5rem + 8.4vw, 8.2rem)", fontWeight: 450, fontStretch: "118%" }}
        >
          {["MAMPITUBA", "EM LUZ"].map((word, index) => (
            <span key={word + index} className="hero-letter block" style={{ ["--i" as string]: index * 3 }}>
              {word}
            </span>
          ))}
        </h1>
        <p className="hero-rise type-lead mt-6 max-w-[46ch]" style={{ ["--d" as string]: "1s" }}>
          {content.hero.lead}
        </p>
        <p className="hero-rise mt-3 text-silver" style={{ ["--d" as string]: "1.1s" }}>{content.hero.quote}</p>
        <p className="hero-rise type-meta mt-2" style={{ ["--d" as string]: "1.15s" }}>{content.hero.credit}</p>
        <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "1.25s" }}>
          <a href={content.hero.cta.href} className="btn btn-solid">
            {content.hero.cta.label}
          </a><a className="btn btn-ghost" href="#propostas">Visualizar iluminação</a>
        </div>
      </div>
    </section>
  );
}
