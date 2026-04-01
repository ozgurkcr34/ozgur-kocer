import SectionLabel from '../ui/SectionLabel'
import RevealWrapper from '../ui/RevealWrapper'
import Divider from '../ui/Divider'

const EMAIL = 'ozgur@ozgurkocer.com'

export default function Connection() {
  return (
    <section id="connection" className="py-32 md:py-48">
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 lg:px-20">

        <RevealWrapper>
          <SectionLabel number="05" title="The Connection" />
        </RevealWrapper>

        {/* Headline */}
        <RevealWrapper delay={100}>
          <h2
            className="font-display font-black leading-tight text-parchment mb-8 max-w-3xl"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            Let's talk.
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={180}>
          <p className="font-serif italic text-parchment-dim text-lg leading-relaxed max-w-md mb-16">
            About code, craft, or the intersection of both.
            I'm always open to interesting conversations.
          </p>
        </RevealWrapper>

        <Divider className="mb-16" />

        {/* Email CTA */}
        <RevealWrapper delay={260}>
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[10px] text-parchment-dim tracking-widest uppercase">
              Reach me at
            </span>
            <a
              href={`mailto:${EMAIL}`}
              id="contact-email"
              className="group inline-flex items-center gap-4 font-display font-black text-parchment hover:text-cobalt transition-colors duration-300"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
              aria-label={`Send email to ${EMAIL}`}
            >
              {EMAIL}
              <span
                className="font-mono text-base text-cobalt opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </div>
        </RevealWrapper>

      </div>

      {/* Footer */}
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 lg:px-20 mt-32 pt-10 border-t border-parchment/5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="font-display font-black text-lg text-parchment tracking-tight">ÖK</span>
          <p className="font-mono text-[9px] text-parchment-dim tracking-wider">
            © {new Date().getFullYear()} Özgür KOÇER — Software Developer & Master Barber
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-cobalt" aria-hidden="true" />
            <span className="font-mono text-[9px] text-parchment-dim tracking-wider">Istanbul, Turkey</span>
          </div>
        </div>
      </div>

    </section>
  )
}
