import Link from "next/link";
import { neoHero, architectureLayers } from "@/lib/site";

const HeroNeo = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-margin-desktop py-16 grid grid-cols-12 gap-gutter relative">
      {/* Left: Main content */}
      <div className="col-span-12 md:col-span-8 space-y-8">
        {/* Status badge */}
        <div className="inline-block px-3 py-1 bg-secondary text-on-secondary font-data-mono text-label-sm mb-4">
          {neoHero.statusBadge}
        </div>

        {/* Heading */}
        <h1 className="font-headline-lg text-headline-lg text-primary max-w-2xl">
          Frontend-Focused <br />
          <span className="text-secondary">Full-Stack Software Engineer</span>
        </h1>

        {/* Tagline */}
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
          {neoHero.tagline}
        </p>

        {/* Support line */}
        <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
          {neoHero.supportLine}
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href={neoHero.ctaPrimary.href}
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 font-label-md uppercase tracking-wider hover:opacity-90 active:opacity-70 transition-all border border-primary"
          >
            {neoHero.ctaPrimary.label}
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </Link>
          <Link
            href={neoHero.ctaSecondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 font-label-md uppercase tracking-wider hover:bg-secondary hover:text-on-secondary hover:border-secondary transition-all"
          >
            {neoHero.ctaSecondary.label}
          </Link>
          <Link
            href={neoHero.ctaText.href}
            className="text-secondary font-label-md uppercase tracking-wider underline underline-offset-4 hover:opacity-80 px-2 py-3"
          >
            {neoHero.ctaText.label}
          </Link>
        </div>

        {/* Technical Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8">
          <div className="border border-outline-variant bg-surface p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 font-data-mono text-[80px] leading-none select-none group-hover:opacity-20 transition-opacity">
              01
            </div>
            <h3 className="font-label-md text-label-md text-secondary uppercase mb-4 tracking-widest border-b border-outline-variant pb-2">
              FRONTEND_CORE
            </h3>
            <ul className="space-y-3 font-data-mono text-label-md">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary shrink-0" /> React.js
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary shrink-0" /> Next.js
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary shrink-0" /> TypeScript
              </li>
            </ul>
          </div>

          <div className="border border-outline-variant bg-surface p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 font-data-mono text-[80px] leading-none select-none group-hover:opacity-20 transition-opacity">
              02
            </div>
            <h3 className="font-label-md text-label-md text-secondary uppercase mb-4 tracking-widest border-b border-outline-variant pb-2">
              BACKEND_SERVICES
            </h3>
            <ul className="space-y-3 font-data-mono text-label-md">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary shrink-0" /> Node.js / Express
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary shrink-0" /> Java 17+
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-secondary shrink-0" /> Spring Boot
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right: Architecture Diagram */}
      <div className="hidden md:flex col-span-4 flex-col justify-center items-center relative py-12">
        <div className="w-full h-full border border-outline border-dashed p-8 blueprint-accent flex flex-col gap-6 items-center justify-center">
          {architectureLayers.map((layer) => (
            <div
              key={layer.label}
              className={`w-48 p-4 border ${layer.color} bg-surface flex flex-col items-center gap-2 technical-callout`}
            >
              <span className={`material-symbols-outlined ${layer.iconColor}`}>
                {layer.icon}
              </span>
              <span className="font-label-md uppercase">{layer.label}</span>
              <div className="text-[10px] font-data-mono text-on-surface-variant">
                {layer.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroNeo;

