import Image from 'next/image'
import SectionLabel from '../ui/SectionLabel'
import RevealWrapper from '../ui/RevealWrapper'

export default function Intro() {
  return (
    <section
      id="intro"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-[0.07]" aria-hidden="true" />

      {/* ── Portrait image: full right half, behind content ── */}
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[55%] hidden lg:block"
        aria-hidden="true"
      >
        {/* Diagonal clip: left edge angles in, creating editorial cut */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: 'polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
        >
          <Image
            src="/walpaper.png"
            alt="Özgür KOÇER — Software Developer and Master Barber"
            fill
            priority
            sizes="55vw"
            className="object-cover object-center"
            style={{ objectPosition: '48% center' }}
          />

          {/* Charcoal gradient: left fade blends image into text */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, #1a1916 0%, rgba(26,25,22,0.75) 28%, rgba(26,25,22,0.2) 55%, transparent 100%)',
            }}
          />

          {/* Top & bottom vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, #1a1916 0%, transparent 18%, transparent 80%, #1a1916 100%)',
            }}
          />

          {/* Cobalt accent line on diagonal edge */}
          <div
            className="absolute top-0 bottom-0 w-px bg-cobalt opacity-30"
            style={{ left: '12%' }}
          />
        </div>

        {/* ── Overlaid corner annotations ── */}
        <div className="absolute top-10 right-8 z-10 flex flex-col items-end gap-1.5">
          <span className="font-mono text-[9px] text-parchment/60 tracking-widest uppercase">
            38 Years
          </span>
          <span className="font-mono text-[9px] text-parchment/60 tracking-widest uppercase">
            Dual Craft
          </span>
          <div className="w-4 h-px bg-cobalt mt-1 opacity-70" />
        </div>

        {/* ── Bottom-left image caption ── */}
        <div className="absolute bottom-16 right-8 z-10 text-right">
          <p className="font-mono text-[8px] text-parchment/40 tracking-widest uppercase">
            Digital Artisan
          </p>
          <p className="font-mono text-[8px] text-cobalt/60 tracking-widest uppercase">
            Istanbul · Turkey
          </p>
        </div>
      </div>

      {/* ── Main content grid ── */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-0 items-center min-h-screen py-32">

          {/* ── Left: Text ─────────────────────────────── */}
          <div className="lg:col-span-3 flex flex-col justify-center">

            <RevealWrapper delay={0}>
              <SectionLabel number="01" title="The Artisan" />
            </RevealWrapper>

            <RevealWrapper delay={120}>
              <h1
                className="font-display font-black leading-[0.92] tracking-tight text-parchment mb-8"
                style={{ fontSize: 'clamp(3.5rem, 9vw, 7.5rem)' }}
              >
                ÖZGÜR<br />
                <span className="text-cobalt">KOÇER</span>
              </h1>
            </RevealWrapper>

            <RevealWrapper delay={240}>
              <p
                className="font-serif italic text-parchment-dim leading-relaxed mb-12 max-w-xs"
                style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)' }}
              >
                "Crafting lines of code.<br />
                Sculpting lines of character."
              </p>
            </RevealWrapper>

            <RevealWrapper delay={360}>
              <div className="flex flex-wrap items-center gap-8">
                <a
                  href="#forge"
                  id="cta-work"
                  className="group font-mono text-xs text-parchment tracking-widest uppercase flex items-center gap-3 hover:text-cobalt transition-colors duration-300"
                >
                  The Work
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
                <div className="w-px h-4 bg-parchment-dim opacity-30" aria-hidden="true" />
                <a
                  href="#studio"
                  id="cta-studio"
                  className="group font-mono text-xs text-parchment-dim tracking-widest uppercase flex items-center gap-3 hover:text-cobalt transition-colors duration-300"
                >
                  The Studio
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </div>
            </RevealWrapper>
          </div>

          {/* Right col: empty — image is absolutely positioned behind */}
          <div className="lg:col-span-2" aria-hidden="true" />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-6 md:left-12 lg:left-20 z-10 flex items-center gap-3">
        <div className="w-6 h-px bg-parchment-dim opacity-40" aria-hidden="true" />
        <span className="font-mono text-[9px] text-parchment-dim tracking-widest uppercase">
          Scroll to explore
        </span>
      </div>
    </section>
  )
}

