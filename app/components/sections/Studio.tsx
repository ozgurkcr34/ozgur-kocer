import SectionLabel from '../ui/SectionLabel'
import RevealWrapper from '../ui/RevealWrapper'
import Divider from '../ui/Divider'

const STATS = [
  { value: '15+', label: 'Years at the chair' },
  { value: '38',  label: 'Years of precision' },
  { value: '∞',   label: 'Conversations held' },
]

export default function Studio() {
  return (
    <section id="studio" className="py-32 md:py-40 bg-charcoal-mid overflow-hidden" style={{ backgroundColor: '#232120' }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 lg:px-20">

        <RevealWrapper>
          <SectionLabel number="04" title="The Studio" />
        </RevealWrapper>

        {/* Full-bleed pull-quote */}
        <RevealWrapper delay={100}>
          <div className="mb-24 relative pl-8">
            <div
              className="absolute left-0 top-0 bottom-0 w-0.5 bg-cobalt"
              aria-hidden="true"
            />
            <blockquote
              className="font-display font-black leading-tight text-parchment max-w-4xl"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3.25rem)' }}
            >
              "Fifteen years behind the chair. Every client is a conversation.
              Every cut is a contract."
            </blockquote>
          </div>
        </RevealWrapper>

        <Divider className="mb-24" />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left: abstract visual */}
          <div className="lg:col-span-5">
            <RevealWrapper>
              <div className="aspect-[3/4] bg-charcoal-lt relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 dot-grid opacity-10" aria-hidden="true" />

                {/* Central symbolic composition */}
                <div className="relative z-10 text-center select-none">
                  <div
                    className="font-display font-black leading-none text-cobalt opacity-15 mb-4"
                    style={{ fontSize: '11rem' }}
                    aria-hidden="true"
                  >
                    ✂
                  </div>
                  <p className="font-mono text-[9px] text-parchment-dim tracking-[0.4em] uppercase">
                    Master Barber
                  </p>
                  <div className="w-8 h-px bg-cobalt mx-auto my-3" aria-hidden="true" />
                  <p className="font-mono text-[9px] text-cobalt tracking-[0.4em] uppercase">
                    15+ Years
                  </p>
                </div>

                {/* Corner inscription */}
                <div className="absolute bottom-6 right-6 text-right">
                  <p className="font-mono text-[8px] text-parchment-dim tracking-wider">Istanbul</p>
                  <p className="font-mono text-[8px] text-parchment-dim tracking-wider">Turkey</p>
                </div>

                {/* Top-left corner detail */}
                <div className="absolute top-6 left-6">
                  <div className="w-4 h-px bg-cobalt opacity-60 mb-1" aria-hidden="true" />
                  <div className="w-px h-4 bg-cobalt opacity-60" aria-hidden="true" />
                </div>
              </div>
            </RevealWrapper>
          </div>

          {/* Right: copy + stats */}
          <div className="lg:col-span-7 flex flex-col gap-10 lg:pt-8">

            <RevealWrapper delay={100}>
              <h2
                className="font-display font-black leading-tight text-parchment"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
              >
                The studio is where precision becomes personal.
              </h2>
            </RevealWrapper>

            <RevealWrapper delay={200}>
              <p className="text-base text-parchment-dim leading-loose">
                Barbering isn't a side hustle. It's a second language — one I've spoken for over fifteen years. I've learned more about problem-solving, human psychology, and the weight of trust from a client in my chair than from any bootcamp or course.
              </p>
            </RevealWrapper>

            <RevealWrapper delay={280}>
              <p className="font-serif italic text-parchment-dim leading-loose text-sm border-l-2 border-cobalt pl-4">
                "The best work happens when someone relaxes and trusts you completely. In the chair. In the codebase. Same principle."
              </p>
            </RevealWrapper>

            {/* Stats */}
            <RevealWrapper delay={360}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-parchment/5">
                {STATS.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <span className="font-display font-black text-3xl text-cobalt">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[9px] text-parchment-dim tracking-widest uppercase leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </RevealWrapper>

          </div>
        </div>

      </div>
    </section>
  )
}
