import SectionLabel from '../ui/SectionLabel'
import RevealWrapper from '../ui/RevealWrapper'
import Divider from '../ui/Divider'

const PILLARS = [
  {
    number: '01',
    heading: 'Attention to Detail',
    quote: 'A bad haircut and a bad deploy share the same root cause: rushing.',
    body: 'After fifteen years at the chair, I learned that the difference between good and great lives in the details others skip. A fade that isn\'t blended. A function that almost works. Both are visible. Both matter.',
  },
  {
    number: '02',
    heading: 'Reading the Brief',
    quote: 'Understand the vision before touching the scissors — or the keyboard.',
    body: 'Every client sits down with something in mind they don\'t quite have words for. My job — whether in conversation or a product spec — is to listen past the words and understand what they actually need.',
  },
  {
    number: '03',
    heading: 'Aesthetic Precision',
    quote: 'You can spot a line that\'s 2mm off. You can spot a design that doesn\'t breathe.',
    body: 'Years of training an eye for proportion, rhythm, and balance don\'t stay in the barbershop. They come with me to every interface, every layout, and every line of code. Craft is craft.',
  },
]

export default function Identity() {
  return (
    <section id="identity" className="py-32 md:py-40 bg-charcoal-mid" style={{ backgroundColor: '#232120' }}>
      <div className="max-w-[1320px] mx-auto px-6 md:px-12 lg:px-20">

        <RevealWrapper>
          <SectionLabel number="02" title="The Craft" />
        </RevealWrapper>

        <RevealWrapper delay={100}>
          <div className="mb-20 max-w-2xl">
            <h2
              className="font-display font-black leading-tight text-parchment mb-5"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              Why being a barber makes me a better developer.
            </h2>
            <p className="font-serif italic text-lg text-parchment-dim">
              Two careers. One consistent philosophy.
            </p>
          </div>
        </RevealWrapper>

        <Divider className="mb-20" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-14">
          {PILLARS.map((pillar, i) => (
            <RevealWrapper key={pillar.number} delay={i * 140}>
              <article className="flex flex-col gap-5">
                <span className="font-mono text-xs text-cobalt tracking-widest">
                  {pillar.number}
                </span>
                <h3 className="font-display font-bold text-xl text-parchment">
                  {pillar.heading}
                </h3>
                <p className="font-serif italic text-parchment-dim leading-relaxed border-l-2 border-cobalt pl-4 text-sm">
                  "{pillar.quote}"
                </p>
                <p className="text-sm text-parchment-dim leading-loose">
                  {pillar.body}
                </p>
              </article>
            </RevealWrapper>
          ))}
        </div>

      </div>
    </section>
  )
}
